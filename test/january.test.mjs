import test, { after, before } from 'node:test'
import assert from 'node:assert/strict'
import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { createServer } from 'vite'
import { LINE_URLS, resolveLineAttribution } from '../src/line-routing.js'

let server
let App
before(async () => {
  server = await createServer({ server: { middlewareMode: true, hmr: false, watch: null }, appType: 'custom' })
  App = (await server.ssrLoadModule('/src/App.jsx')).default
})
after(async () => { await server?.close() })

test('both schedules show all three January evenings in the initial HTML', () => {
  const html = renderToStaticMarkup(React.createElement(App))
  assert.equal(html.match(/<h1\b/g)?.length, 1)
  assert.match(html, /AI×仕事の実践講座/)
  assert.match(html, /参加無料/)
  assert.match(html, /3夜連続・無料オンラインLIVE/)
  assert.match(html, /21:00〜22:00/)
  assert.match(html, /アーカイブ配信はありません/)
  assert.equal(html.match(/<details\b/g)?.length, 3)
  const times = [...html.matchAll(/<time dateTime="([^"]+)"[^>]*>(.+?)<\/time>/gi)]
  assert.equal(times.length, 6)
  times.forEach(([, datetime, label], index) => {
    const offset = index % 3
    assert.equal(datetime, '2027-01-' + (25 + offset) + 'T21:00:00+09:00')
    assert(label.includes('月火水'[offset]))
  })
})

test('each of the three registration links receives the selected landing route', () => {
  for (const [search, target] of [['', LINE_URLS.standard], ['?utm_medium=paid_social', LINE_URLS.paid]]) {
    const html = renderToStaticMarkup(React.createElement(App, { lineAttribution: resolveLineAttribution(search) }))
    const links = html.match(/<a [^>]*data-line-cta="true"[^>]*>/g)
    assert.equal(links?.length, 3)
    assert(links.every(tag => tag.includes('href="' + target + '"')))
  }
})
