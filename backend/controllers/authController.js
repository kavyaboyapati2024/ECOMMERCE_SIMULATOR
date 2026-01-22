const bcrypt = require('bcryptjs');
const { generateToken } = require('../utils/token');

// In-memory users store for demo purposes
const users = [];

exports.register = async (req, res) => {
  const { name, email, password } = req.body || {};
  if (!name || !email || !password) return res.status(400).json({ message: 'Missing fields' });
  const existing = users.find(u => u.email === email);
  if (existing) return res.status(409).json({ message: 'User exists' });
  const hashed = await bcrypt.hash(password, 10);
  const user = { id: String(users.length + 1), name, email, password: hashed };
  users.push(user);
  const token = generateToken({ id: user.id, email: user.email, name: user.name });
  res.status(201).json({ user: { id: user.id, name, email }, token });
};

exports.login = async (req, res) => {
  const { email, password } = req.body || {};
  const user = users.find(u => u.email === email);
  if (!user) return res.status(401).json({ message: 'Invalid credentials' });
  const ok = await bcrypt.compare(password, user.password);
  if (!ok) return res.status(401).json({ message: 'Invalid credentials' });
  const token = generateToken({ id: user.id, email: user.email, name: user.name });
  res.json({ user: { id: user.id, name: user.name, email: user.email }, token });
};

exports.me = (req, res) => {
  res.json({ user: req.user });
};
