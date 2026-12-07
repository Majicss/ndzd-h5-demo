const http = require('http')
const fs = require('fs')
const path = require('path')
const root = path.join(__dirname, 'dist')
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.jpg': 'image/jpeg', '.ico': 'image/x-icon', '.mp3': 'audio/mpeg', '.ttf': 'font/ttf' }
const port = Number(process.env.PORT || 8788)
if (!fs.existsSync(path.join(root, 'index.html'))) {
  console.error('No build found. Run npm run build first.')
  process.exit(1)
}
const server = http.createServer((req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') { res.writeHead(405); return res.end() }
  let pathname
  try { pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname) }
  catch { res.writeHead(400); return res.end() }
  if (pathname === '/') pathname = '/index.html'
  if (!/^\/[a-zA-Z0-9._/-]+$/.test(pathname)) { res.writeHead(404); return res.end() }
  const target = path.resolve(root, '.' + pathname)
  if (!target.startsWith(root + path.sep) || !types[path.extname(target)]) { res.writeHead(404); return res.end() }
  fs.stat(target, (err, st) => {
    if (err || !st.isFile()) { res.writeHead(404); return res.end() }
    res.writeHead(200, { 'Content-Type': types[path.extname(target)], 'X-Content-Type-Options': 'nosniff', 'Content-Length': st.size })
    if (req.method === 'HEAD') return res.end()
    fs.createReadStream(target).on('error', () => res.destroy()).pipe(res)
  })
})
server.listen(port, '127.0.0.1', () => {
  console.log('Open http://127.0.0.1:' + server.address().port + '/ in your browser; Ctrl+C to stop.')
})
