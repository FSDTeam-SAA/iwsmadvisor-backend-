import { createRequire } from 'module';

var require = createRequire(import.meta.url);
var module = { exports: {} };

const catchAsync = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

export default catchAsync;
