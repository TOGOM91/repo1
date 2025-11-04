const http = require('http');

const hostname = '0.0.0.0';
const port = 3000;

const server = http.createServer((req, res) => {
  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.end(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>Application Node.js</title>
    </head>
    <body>
      <h1>🚀 Application Node.js</h1>
      <p>Cette application est déployée avec GitHub Actions!</p>
      <p>Version: 1.0.0</p>
    </body>
    </html>
  `);
});

server.listen(port, hostname, () => {
  console.log(`Serveur démarré sur http://${hostname}:${port}/`);
});