export function simpleThrottle(func, delay) {
  let flag = true;
  return function (...args) {
    if (flag) {
      func.apply(this, args);
      flag = false;
      setTimeout(() => (flag = true), delay);
    }
  };
}

function throttle(fn, delay) {
  let t = 0;
  return function (...args) {
    let now = Date.now();
    if (now - t >= delay) {
      fn.apply(this, args);
      t = now;
    }
  };
}
