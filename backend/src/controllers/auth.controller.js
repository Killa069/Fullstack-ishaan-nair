const prisma = require('../prismaClient');
const { validateSignup } = require('../utils/validators');
const { hashPassword, comparePassword } = require('../utils/hash');
const jwt = require('jsonwebtoken');
require('dotenv').config();

const JWT_SECRET = process.env.JWT_SECRET || 'dev_secret';
const ACCESS_TOKEN_EXPIRES_IN = process.env.ACCESS_TOKEN_EXPIRES_IN || '15m';

async function signup(req, res) {
  const { name, email, address, password } = req.body;
  const errors = validateSignup({ name, email, address, password });
  if (errors.length) return res.status(400).json({ success: false, errors });

  try {
    const hashed = await hashPassword(password);
    const user = await prisma.user.create({
      data: { name, email, passwordHash: hashed, address: address || null, role: 'USER' },
      select: { id: true, name: true, email: true, address: true, role: true, createdAt: true }
    });
    const token = jwt.sign({ id: user.id, role: user.role, email: user.email }, JWT_SECRET, { expiresIn: ACCESS_TOKEN_EXPIRES_IN });
    res.json({ success: true, data: { user, accessToken: token } });
  } catch (err) {
    if (err.code === 'P2002') {
      return res.status(409).json({ success: false, message: 'Email already exists' });
    }
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
}

async function login(req, res) {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ success: false, message: 'Email & password required' });
  try {
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) return res.status(401).json({ success: false, message: 'Invalid credentials' });
    const ok = await comparePassword(password, user.passwordHash);
    if (!ok) return res.status(401).json({ success: false, message: 'Invalid credentials' });
    const token = jwt.sign({ id: user.id, role: user.role, email: user.email }, JWT_SECRET, { expiresIn: ACCESS_TOKEN_EXPIRES_IN });
    res.json({ success: true, data: { user: { id: user.id, name: user.name, email: user.email, role: user.role }, accessToken: token }});
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
}

module.exports = { signup, login };
