const http = require('http');
const server = http.createServer((req, res) => {
  res.end('ok');
});
server.listen(3001, () => {
  console.log('TEST SERVER listening on http://localhost:3001');
});
