const { greet } = require('./utils');
const config = require('./config');

function app(req, res) {
  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/plain');
  res.end(`${greet('dari WSL')} - ${config.appName}\n`);
}

module.exports = app;
