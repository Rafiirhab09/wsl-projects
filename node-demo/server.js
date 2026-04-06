const http = require('http');
const config = require('./config');

const server = http.createServer();

server.on('error', (err) => {
  console.error(`Server error: ${err.message}`);
});

module.exports = server;
