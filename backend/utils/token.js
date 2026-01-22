const jwt = require('jsonwebtoken');

exports.generateToken = (payload) => {
  const secret = process.env.JWT_SECRET || 'dev_secret';
  const options = { expiresIn: '7d' };
  return jwt.sign(payload, secret, options);
};
