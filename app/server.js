const http = require('node:http');

const PORT = process.env.PORT || 3000;
let requestCount = 0;

function createServer() {
  return http.createServer((req, res) => {
    if (req.url === '/healthz') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify({ status: 'ok' }));
    }
    if (req.url === '/metrics') {
      res.writeHead(200, { 'Content-Type': 'text/plain' });
      return res.end(`http_requests_total ${requestCount}\n`);
    }
    requestCount++;
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('Hello from k0s lab\n');
  });
}

module.exports = { createServer };

if (require.main === module) {
  createServer().listen(PORT, () => console.log(`listening on ${PORT}`));
}
