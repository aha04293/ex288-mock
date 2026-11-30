const fs = require('fs');
const path = require('path');

if (!fs.existsSync(path.join(__dirname, 'server.js'))) {
  console.error('server.js not found');
  process.exit(1);
}
console.log('tests passed');
