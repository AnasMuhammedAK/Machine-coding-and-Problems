import util from "util";

// Simple structured logger without external dependencies.
// Exports: info, warn, error, debug, requestLogger

function timestamp() {
  return new Date().toISOString();
}

function format(level, msg, meta) {
  const base = { time: timestamp(), level, message: msg };
  if (meta !== undefined) base.meta = meta;
  return JSON.stringify(base, null, 4);
}

function info(msg, meta) {
  console.log(format("info", msg, meta));
}

function warn(msg, meta) {
  console.warn(format("warn", msg, meta));
}

function error(msg, meta) {
  // If meta is an Error, include stack
  if (meta instanceof Error) {
    meta = { message: meta.message, stack: meta.stack };
  }
  console.error(format("error", msg, meta));
}

function debug(msg, meta) {
  // Use console.debug if available; fallback to console.log
  const out = format("debug", msg, meta);
  if (console.debug) console.debug(out);
  else console.log(out);
}

// Express middleware that logs incoming requests and the response status when finished.
function requestLogger(req, res, next) {
  const start = Date.now();
  info(`--> ${req.method} ${req.originalUrl}`, { ip: req.ip });

  res.on("finish", () => {
    const duration = Date.now() - start;
    info(
      `<-- ${req.method} ${req.originalUrl} ${res.statusCode} ${duration}ms`,
      {
        ip: req.ip,
        statusCode: res.statusCode,
        durationMs: duration,
      }
    );
  });

  next();
}

export {
  info,
  warn,
  error,
  debug,
  requestLogger,
};
