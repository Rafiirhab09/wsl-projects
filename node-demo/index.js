const http = require('http');
const config = require('./config');
const { getTime } = require('./utils');
const app = require('./app');

const server = http.createServer(app);

server.listen(config.port, config.hostname, () => {
  console.log(`Server running at http://${config.hostname}:${config.port}/`);
  console.log(`Started at: ${getTime()}`);
});
