const express = require('express');
const router = express.Router();
const db = require('../models/db');
const multer = require('multer');
const path = require('path');
const jwt = require('jsonwebtoken');

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/');
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});
const upload = multer({ storage: storage });

function verifyAdmin(req, res, next) {
  const token = req.headers['authorization'];
  if (!token) return res.status(401).json({ message: 'No token' });
  try {
    const decoded = jwt.verify(token.replace('Bearer ', ''), process.env.JWT_SECRET);
    if (!decoded.is_admin) return res.status(403).json({ message: 'Not admin' });
    req.user = decoded;
    next();
  } catch {
    res.status(401).json({ message: 'Invalid token' });
  }
}

// Upload new skin
router.post('/upload', verifyAdmin, upload.single('image'), async (req, res) => {
  const { title, category, price } = req.body;
  const image = req.file ? req.file.filename : null;
  await db.execute('INSERT INTO products (title, image, category, price) VALUES (?, ?, ?, ?)', [title, image, category, price]);
  res.json({ message: 'Product uploaded' });
});

// Edit skin
router.put('/edit/:id', verifyAdmin, upload.single('image'), async (req, res) => {
  const { title, category, price } = req.body;
  const { id } = req.params;
  let sql = 'UPDATE products SET title=?, category=?, price=?';
  let params = [title, category, price];
  if (req.file) {
    sql += ', image=?';
    params.push(req.file.filename);
  }
  sql += ' WHERE id=?';
  params.push(id);
  await db.execute(sql, params);
  res.json({ message: 'Product updated' });
});

// Delete skin
router.delete('/delete/:id', verifyAdmin, async (req, res) => {
  const { id } = req.params;
  await db.execute('DELETE FROM products WHERE id=?', [id]);
  res.json({ message: 'Product deleted' });
});

module.exports = router;
