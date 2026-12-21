const { v4: * } } = require('v4');

const build = (v) => {
  v.set(0, 0, 0, 'fixed', true); // fixed
  v.clear(0, 0, 0); // clear
  v.set(x, y, z, color, v1); // set
  return { result: v };
};

export { build };