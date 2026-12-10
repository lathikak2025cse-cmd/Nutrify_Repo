const jwt = require('jsonwebtoken');

const getJwtSecret = () => process.env.JWT_SECRET || process.env.secret_Key;

const middleware = (req, res, next) => {
  const auth = req.headers.authorization;
  if (!auth || !auth.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Unauthorized User' });
  }

  const token = auth.split(' ')[1];
  if (!token) {
    return res.status(401).json({ message: 'Unauthorized User' });
  }

  const secret = getJwtSecret();
  if (!secret) {
    return res.status(500).json({ message: 'Server authentication secret is not configured' });
  }

  jwt.verify(token, secret, (err, decoded) => {
    if (err || !decoded) {
      return res.status(401).json({ message: 'Invalid token' });
    }
    req.user = decoded;
    return next();
  });
};

const AdminMiddleware = (req, res, next) => {
  if (!req.user || req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Only Admins are Allowed' });
  }
  return next();
};

module.exports = { middleware, AdminMiddleware };