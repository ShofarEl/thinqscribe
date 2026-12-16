export default function authRateLimit(maximum, windowMs) {
  const requests = new Map();
  let nextCleanup = 0;

  return (req, res, next) => {
    const now = Date.now();
    if (now >= nextCleanup) {
      for (const [key, record] of requests) {
        if (record.expiresAt <= now) requests.delete(key);
      }
      nextCleanup = now + Math.min(windowMs, 60000);
    }

    const key = req.ip;
    let record = requests.get(key);
    if (!record || record.expiresAt <= now) {
      if (requests.size >= 10000) {
        res.set('Retry-After', '60');
        return res.status(429).json({ message: 'Too many attempts. Try again in a few minutes.' });
      }
      record = { count: 0, expiresAt: now + windowMs };
      requests.set(key, record);
    }

    if (record.count >= maximum) {
      res.set('Retry-After', String(Math.ceil((record.expiresAt - now) / 1000)));
      return res.status(429).json({ message: 'Too many attempts. Try again in a few minutes.' });
    }

    record.count += 1;
    next();
  };
}
