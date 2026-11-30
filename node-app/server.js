const http = require('http');
const fs = require('fs');

const port = process.env.PORT || 8080;
let ready = false;
setTimeout(() => { ready = true; }, 5000);

http.createServer((req, res) => {
  if (req.url === '/health') {
    res.end('ok\n');
  } else if (req.url === '/ready') {
    res.statusCode = ready ? 200 : 503;
    res.end(ready ? 'ready\n' : 'not ready\n');
  } else if (req.url === '/motd') {
    fs.readFile('/opt/config/motd.txt', 'utf8', (err, data) => {
      if (err) { res.statusCode = 404; res.end('no motd\n'); } else { res.end(data); }
    });
  } else {
    res.end(`${process.env.MESSAGE || 'hello'} (db user: ${process.env.DB_USER || 'none'})\n`);
  }
}).listen(port, () => console.log(`listening on ${port}`));
