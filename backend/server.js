const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || 'farmchainx-secret-key';

app.use(cors());
app.use(express.json());

const users = [];
const products = [
  { id: 'FCX-0001', name: 'Organic Wheat', qty: '500 kg', date: '2026-04-01', location: 'Punjab Farm', status: 'In Transit', quality: 92 },
  { id: 'FCX-0002', name: 'Basmati Rice', qty: '300 kg', date: '2026-03-28', location: 'Haryana Farm', status: 'Delivered', quality: 88 },
  { id: 'FCX-0003', name: 'Fresh Tomatoes', qty: '200 kg', date: '2026-03-25', location: 'Maharashtra Farm', status: 'At Warehouse', quality: 76 },
  { id: 'FCX-0004', name: 'Green Lentils', qty: '150 kg', date: '2026-03-22', location: 'MP Farm', status: 'Harvested', quality: 95 },
];
const orders = [
  { id: 'ORD-1001', productId: 'FCX-0001', customer: 'Retailer A', status: 'Confirmed', total: 7200 },
  { id: 'ORD-1002', productId: 'FCX-0003', customer: 'Retailer B', status: 'Delivered', total: 4200 },
];
const feedbacks = [];

const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
const validatePassword = (password) => typeof password === 'string' && password.length >= 6;

const authenticate = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  const token = authHeader.split(' ')[1];

  try {
    const payload = jwt.verify(token, JWT_SECRET);
    req.user = payload;
    next();
  } catch (error) {
    return res.status(401).json({ error: 'Invalid token' });
  }
};

app.get('/', (req, res) => {
  res.json({ message: 'FarmChainX Backend API is running.' });
});

app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ error: 'Name, email, and password are required.' });
    }

    if (!validateEmail(email)) {
      return res.status(400).json({ error: 'Invalid email format.' });
    }

    if (!validatePassword(password)) {
      return res.status(400).json({ error: 'Password must be at least 6 characters.' });
    }

    if (users.some((user) => user.email === email)) {
      return res.status(409).json({ error: 'Email already registered.' });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const newUser = {
      id: users.length + 1,
      name,
      email,
      role: role || 'consumer',
      passwordHash,
      createdAt: new Date().toISOString(),
    };

    users.push(newUser);

    const token = jwt.sign({ id: newUser.id, email: newUser.email, role: newUser.role }, JWT_SECRET, { expiresIn: '7d' });

    res.status(201).json({
      token,
      user: { id: newUser.id, name: newUser.name, email: newUser.email, role: newUser.role },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error during registration.' });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required.' });
    }

    const user = users.find((u) => u.email === email);
    if (!user) {
      return res.status(401).json({ error: 'Invalid email or password.' });
    }

    const match = await bcrypt.compare(password, user.passwordHash);
    if (!match) {
      return res.status(401).json({ error: 'Invalid email or password.' });
    }

    const token = jwt.sign({ id: user.id, email: user.email, role: user.role }, JWT_SECRET, { expiresIn: '7d' });

    res.json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error during login.' });
  }
});

app.get('/api/products', (req, res) => {
  res.json(products);
});

app.get('/api/orders', authenticate, (req, res) => {
  res.json(orders.filter((order) => req.user.role === 'farmer' || req.user.role === 'distributor' || req.user.role === 'consumer'));
});

app.get('/api/traceability/:id', (req, res) => {
  const { id } = req.params;
  const product = products.find((item) => item.id === id);
  if (!product) {
    return res.status(404).json({ error: 'Product not found.' });
  }

  res.json({
    id: product.id,
    history: [
      { stage: 'Harvest', location: product.location, timestamp: '2026-03-20' },
      { stage: 'Warehouse', location: 'Central Storage', timestamp: '2026-03-23' },
      { stage: 'Dispatch', location: 'Distribution Hub', timestamp: '2026-03-26' },
    ],
  });
});

app.post('/api/scan', (req, res) => {
  const { code } = req.body;
  if (!code) {
    return res.status(400).json({ error: 'Scan code is required.' });
  }

  const product = products.find((item) => item.id === code);
  if (!product) {
    return res.status(404).json({ error: 'Product not found.' });
  }

  res.json({ success: true, product });
});

app.post('/api/feedback', authenticate, (req, res) => {
  const { message, productId } = req.body;
  if (!message || !productId) {
    return res.status(400).json({ error: 'Product ID and message are required.' });
  }

  const feedback = {
    id: feedbacks.length + 1,
    productId,
    message,
    userEmail: req.user.email,
    createdAt: new Date().toISOString(),
  };

  feedbacks.push(feedback);
  res.status(201).json({ success: true, feedback });
});

users.push({
  id: 1,
  name: 'Test Farmer',
  email: 'farmer@demo.com',
  role: 'farmer',
  passwordHash: bcrypt.hashSync('password123', 10),
  createdAt: new Date().toISOString(),
});

users.push({
  id: 2,
  name: 'Test Distributor',
  email: 'distributor@demo.com',
  role: 'distributor',
  passwordHash: bcrypt.hashSync('password123', 10),
  createdAt: new Date().toISOString(),
});

users.push({
  id: 3,
  name: 'Test Consumer',
  email: 'consumer@demo.com',
  role: 'consumer',
  passwordHash: bcrypt.hashSync('password123', 10),
  createdAt: new Date().toISOString(),
});

app.listen(PORT, () => {
  console.log(`FarmChainX backend running on port ${PORT}`);
  console.log('Demo accounts:');
  console.log('  farmer@demo.com / password123');
  console.log('  distributor@demo.com / password123');
  console.log('  consumer@demo.com / password123');
});
