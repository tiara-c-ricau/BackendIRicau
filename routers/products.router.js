const express = require('express');
const ProductManager = require('../managers/ProductManager');
const router = express.Router();
const pm = new ProductManager();

// Base path: /api/products

// GET / -> listar todos
router.get('/', async (req, res) => {
  const products = await pm.getAll();
  res.json(products);
});

// GET /:pid -> obtener por id
router.get('/:pid', async (req, res) => {
  const { pid } = req.params;
  const product = await pm.getById(pid);
  if (!product) return res.status(404).json({ error: 'Producto no encontrado' });
  res.json(product);
});

// POST / -> agregar
router.post('/', async (req, res) => {
  const body = req.body;
  // Se podrían agregar validaciones aquí
  try {
    const created = await pm.add(body);
    res.status(201).json(created);
  } catch (err) {
    res.status(500).json({ error: 'Error al crear producto', details: err.message });
  }
});

// PUT /:pid -> actualizar (no modificar id)
router.put('/:pid', async (req, res) => {
  const { pid } = req.params;
  const updates = req.body;
  try {
    const updated = await pm.update(pid, updates);
    if (!updated) return res.status(404).json({ error: 'Producto no encontrado' });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: 'Error al actualizar', details: err.message });
  }
});

// DELETE /:pid -> borrar
router.delete('/:pid', async (req, res) => {
  const { pid } = req.params;
  const ok = await pm.delete(pid);
  if (!ok) return res.status(404).json({ error: 'Producto no encontrado' });
  res.json({ success: true });
});

module.exports = router;
