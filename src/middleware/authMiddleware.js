// middleware/authMiddleware.js
const jwt = require('jsonwebtoken');

exports.auth = (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) return res.status(401).json({ message: 'No token' });

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;

    next();
  } catch (err) {
    res.status(401).json({ message: 'Invalid token' });
  }
};

exports.isAdmin = (req, res, next) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Admin only' });
  }
  next();
};

// middleware/roleMiddleware.js
// Authorization Rules
// ✅ Admin
// ✔ Can view all todos
// ❌ Cannot create / update / delete
// ✅ Normal User
// ✔ Can create
// ✔ Can view own todos
// ✔ Can update own todos
// ✔ Can delete own todos
exports.onlyUser = (req, res, next) => {
  if (req.user.role !== 'user') {
    return res.status(403).json({ message: 'Only normal users allowed' });
  }
  next();
};