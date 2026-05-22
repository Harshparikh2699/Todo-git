// middleware/redisRateLimiter.js
const Redis = require('ioredis');
const redis = new Redis();

module.exports = async (req, res, next) => {
  const key = `rate:${req.user?.id || req.ip}`;

  const requests = await redis.incr(key);

  if (requests === 1) {
    await redis.expire(key, 60);
  }

  if (requests > 5) {
    return res.status(429).json({ message: 'Too many requests' });
  }

  next();
};