

const attempts = new Map();

const WINDOW_MS = 15 * 60 * 1000;
const MAX_ATTEMPTS = 10;

function authLimiter(req, res, next) {
  const key = `${req.ip}:${req.path}`;
  const now = Date.now();
  const record = attempts.get(key);

  if (!record || now - record.windowStart > WINDOW_MS) {
    attempts.set(key, { count: 1, windowStart: now });
    return next();
  }

  if (record.count >= MAX_ATTEMPTS) {
    const retryAfterMin = Math.ceil((WINDOW_MS - (now - record.windowStart)) / 60000);
    return res.status(429).json({ message: `Too many attempts. Please try again in ${retryAfterMin} minute(s).` });
  }

  record.count += 1;
  next();
}

setInterval(() => {
  const now = Date.now();
  for (const [key, record] of attempts.entries()) {
    if (now - record.windowStart > WINDOW_MS) attempts.delete(key);
  }
}, WINDOW_MS).unref();

module.exports = { authLimiter };
