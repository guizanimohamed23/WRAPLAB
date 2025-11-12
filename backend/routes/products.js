const express = require('express');
const router = express.Router();
const db = require('../models/db');

// Get all products with optional category filter
router.get('/', async (req, res) => {
  const { category } = req.query;
  let sql = 'SELECT * FROM products';
  let params = [];
  if (category) {
    sql += ' WHERE category = ?';
    params.push(category);
  }
  const [rows] = await db.execute(sql, params);
  res.json(rows);
});

// Add a new product
router.post('/', async (req, res) => {
  const { title, image, mockup_image, category, price } = req.body;
  await db.execute('INSERT INTO products (title, image, mockup_image, category, price) VALUES (?, ?, ?, ?, ?)', [title, image, mockup_image, category, price]);
  res.json({ message: 'Product added' });
});

// Edit a product
router.put('/:id', async (req, res) => {
  const { title, image, mockup_image, category, price } = req.body;
  await db.execute('UPDATE products SET title=?, image=?, mockup_image=?, category=?, price=? WHERE id=?', [title, image, mockup_image, category, price, req.params.id]);
  res.json({ message: 'Product updated' });
});

// Delete a product
router.delete('/:id', async (req, res) => {
  await db.execute('DELETE FROM products WHERE id=?', [req.params.id]);
  res.json({ message: 'Product deleted' });
});

module.exports = router;
