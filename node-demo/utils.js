function getTime() {
  return new Date().toLocaleString();
}

function greet(name) {
  return `Halo, ${name}!`;
}

module.exports = { getTime, greet };
