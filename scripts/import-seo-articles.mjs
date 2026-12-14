import { execFileSync } from 'node:child_process'
import pg from 'pg'

const ZIP_PATH =
  '/Users/iwan/.gemini/antigravity/brain/d4031487-3753-42a2-9d72-e1d59e1efc16/.user_uploaded/media_1797210465310_2696c277.zip'

function parseFrontmatter(raw) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/)
  if (!match) {
    throw new Error('Frontmatter tidak ditemukan')
  }
  const fmLines = match[1].split(/\r?\n/)
  const map = {}
  for (const line of fmLines) {
    const idx = line.indexOf(':')
    if (idx === -1) continue
    const key = line.slice(0, idx).trim()
    const val = line.slice(idx + 1).trim()
    if (key && !val.startsWith('-')) {
      map[key] = val.replace(/^["']|["']$/g, '')
    }
  }
  return {
    meta: {
      title: map.title || '',
      slug: map.slug || '',
      description: map.description || '',
      category: map.category || 'Penerbitan',
    },
    body: match[2],
  }
}

function makeTextNode(text, bold = false) {
  return {
    detail: 0,
    format: bold ? 1 : 0,
    mode: 'normal',
    style: '',
    text,
    type: 'text',
    version: 1,
  }
}

function makeLinkNode(label, url) {
  return {
    type: 'link',
    format: '',
    indent: 0,
    version: 3,
    direction: 'ltr',
    fields: {
      linkType: 'custom',
      url,
      newTab: !url.startsWith('/') && !url.startsWith('https://www.liventurindo.net'),
    },
    children: [makeTextNode(label, false)],
  }
}

function parseInlineNodes(line) {
  const nodes = []
  const tokenRegex = /(\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*)/g
  let lastIndex = 0
  let match

  while ((match = tokenRegex.exec(line)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(makeTextNode(line.slice(lastIndex, match.index), false))
    }
    if (match[2] && match[3]) {
      nodes.push(makeLinkNode(match[2], match[3]))
    } else if (match[4]) {
      nodes.push(makeTextNode(match[4], true))
    }
    lastIndex = tokenRegex.lastIndex
  }

  if (lastIndex < line.length) {
    nodes.push(makeTextNode(line.slice(lastIndex), false))
  }

  return nodes.length > 0 ? nodes : [makeTextNode(line, false)]
}

function markdownToLexical(body) {
  const lines = body.split(/\r?\n/)
  const children = []
  let listItems = []
  let paraBuffer = []

  const flushPara = () => {
    if (paraBuffer.length === 0) return
    const text = paraBuffer.join(' ').trim()
    paraBuffer = []
    if (!text) return
    children.push({
      type: 'paragraph',
      format: '',
      indent: 0,
      version: 1,
      direction: 'ltr',
      textFormat: 0,
      textStyle: '',
      children: parseInlineNodes(text),
    })
  }

  const flushList = () => {
    if (listItems.length === 0) return
    children.push({
      type: 'list',
      listType: 'bullet',
      start: 1,
      tag: 'ul',
      format: '',
      indent: 0,
      version: 1,
      direction: 'ltr',
      children: listItems.map((itemText, idx) => ({
        type: 'listitem',
        value: idx + 1,
        format: '',
        indent: 0,
        version: 1,
        direction: 'ltr',
        children: parseInlineNodes(itemText),
      })),
    })
    listItems = []
  }

  for (const rawLine of lines) {
    const line = rawLine.trim()
    if (!line) {
      flushPara()
      flushList()
      continue
    }
    if (line.startsWith('# ')) {
      // Skip duplicate H1 (page template renders h1 from post.title)
      continue
    }
    if (line.startsWith('## ')) {
      flushPara()
      flushList()
      children.push({
        type: 'heading',
        tag: 'h2',
        format: '',
        indent: 0,
        version: 1,
        direction: 'ltr',
        children: [makeTextNode(line.slice(3).trim())],
      })
      continue
    }
    if (line.startsWith('### ')) {
      flushPara()
      flushList()
      children.push({
        type: 'heading',
        tag: 'h3',
        format: '',
        indent: 0,
        version: 1,
        direction: 'ltr',
        children: [makeTextNode(line.slice(4).trim())],
      })
      continue
    }
    if (line.startsWith('- ')) {
      flushPara()
      listItems.push(line.slice(2).trim())
      continue
    }
    flushList()
    paraBuffer.push(line)
  }

  flushPara()
  flushList()

  return {
    root: {
      type: 'root',
      format: '',
      indent: 0,
      version: 1,
      direction: 'ltr',
      children,
    },
  }
}

async function upsertViaSupabase(articles) {
  const baseUrl = process.env.SUPABASE_URL
  const secretKey = process.env.SUPABASE_SECRET_KEY
  if (!baseUrl || !secretKey) {
    throw new Error('SUPABASE_URL dan SUPABASE_SECRET_KEY diperlukan')
  }

  const headers = {
    apikey: secretKey,
    Authorization: `Bearer ${secretKey}`,
    'Content-Type': 'application/json',
    Prefer: 'return=minimal',
  }

  let created = 0
  let updated = 0

  for (const item of articles) {
    const checkRes = await fetch(
      `${baseUrl}/rest/v1/posts?slug=eq.${encodeURIComponent(item.slug)}&select=id&limit=1`,
      { headers },
    )
    if (!checkRes.ok) {
      throw new Error(`Gagal cek slug ${item.slug}: ${checkRes.status} ${await checkRes.text()}`)
    }
    const existing = await checkRes.json()
    const payload = {
      title: item.title,
      slug: item.slug,
      category: item.category,
      excerpt: item.excerpt,
      content: item.content,
      published_at: item.publishedAt,
      updated_at: new Date().toISOString(),
    }

    if (existing.length > 0) {
      const patchRes = await fetch(
        `${baseUrl}/rest/v1/posts?id=eq.${existing[0].id}`,
        { method: 'PATCH', headers, body: JSON.stringify(payload) },
      )
      if (!patchRes.ok) {
        throw new Error(`Gagal update ${item.slug}: ${patchRes.status} ${await patchRes.text()}`)
      }
      updated++
    } else {
      const postRes = await fetch(`${baseUrl}/rest/v1/posts`, {
        method: 'POST',
        headers,
        body: JSON.stringify({ ...payload, created_at: new Date().toISOString() }),
      })
      if (!postRes.ok) {
        throw new Error(`Gagal insert ${item.slug}: ${postRes.status} ${await postRes.text()}`)
      }
      created++
    }
  }

  const countRes = await fetch(`${baseUrl}/rest/v1/posts?select=id&limit=1`, {
    headers: { ...headers, Prefer: 'count=exact' },
  })
  const range = countRes.headers.get('content-range') || ''
  console.log(`Selesai (Supabase): ${created} dibuat, ${updated} diperbarui. Content-Range: ${range}`)
}

async function main() {
  const listOut = execFileSync('unzip', ['-Z1', ZIP_PATH], { encoding: 'utf8' })
  const mdFiles = listOut
    .split(/\r?\n/)
    .map((s) => s.trim())
    .filter((s) => s.endsWith('.md'))
    .sort()

  console.log(`Ditemukan ${mdFiles.length} file markdown di dalam zip.`)

  const articles = mdFiles.map((fileName, i) => {
    const raw = execFileSync('unzip', ['-p', ZIP_PATH, fileName], { encoding: 'utf8' })
    const { meta, body } = parseFrontmatter(raw)
    if (!meta.slug || !meta.title) {
      throw new Error(`Slug/title kosong pada ${fileName}`)
    }
    const minute = String(50 - i).padStart(2, '0')
    return {
      title: meta.title,
      slug: meta.slug,
      category: meta.category,
      excerpt: meta.description,
      content: markdownToLexical(body),
      publishedAt: `2026-12-14T08:${minute}:00.000Z`,
    }
  })

  if (process.env.SUPABASE_URL && process.env.SUPABASE_SECRET_KEY) {
    await upsertViaSupabase(articles)
    return
  }

  if (!process.env.DATABASE_URI) {
    throw new Error('DATABASE_URI atau SUPABASE_URL/SUPABASE_SECRET_KEY tidak ditemukan')
  }

  const pool = new pg.Pool({ connectionString: process.env.DATABASE_URI })
  let created = 0
  let updated = 0

  try {
    for (const item of articles) {
      const existing = await pool.query('SELECT id FROM posts WHERE slug = $1 LIMIT 1', [
        item.slug,
      ])

      if (existing.rows.length > 0) {
        await pool.query(
          `UPDATE posts
           SET title = $1, category = $2, excerpt = $3, content = $4::jsonb, published_at = $5, updated_at = NOW()
           WHERE id = $6`,
          [
            item.title,
            item.category,
            item.excerpt,
            JSON.stringify(item.content),
            item.publishedAt,
            existing.rows[0].id,
          ],
        )
        updated++
      } else {
        await pool.query(
          `INSERT INTO posts (title, slug, category, excerpt, content, published_at, updated_at, created_at)
           VALUES ($1, $2, $3, $4, $5::jsonb, $6, NOW(), NOW())`,
          [
            item.title,
            item.slug,
            item.category,
            item.excerpt,
            JSON.stringify(item.content),
            item.publishedAt,
          ],
        )
        created++
      }
    }

    const totalRes = await pool.query('SELECT count(*) FROM posts')
    console.log(
      `Selesai (Postgres): ${created} dibuat, ${updated} diperbarui. Total artikel di database: ${totalRes.rows[0].count}.`,
    )
  } finally {
    await pool.end()
  }
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
