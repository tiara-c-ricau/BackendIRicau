const express = require('express');
const CartManager = require('../managers/CartManager');
const ProductManager = require('../managers/ProductManager');
const router = express.Router();
const cm = new CartManager();
const pm = new ProductManager();

// Base path: /api/carts

// POST / -> crear carrito
router.post('/', async (req, res) => {
  try {
    const cart = await cm.createCart();
    res.status(201).json(cart);
  } catch (err) {
    res.status(500).json({ error: 'Error creando carrito', details: err.message });
  }
});

// GET /:cid -> listar productos del carrito
router.get('/:cid', async (req, res) => {
  const { cid } = req.params;
  const cart = await cm.getCartById(cid);
  if (!cart) return res.status(404).json({ error: 'Carrito no encontrado' });
  res.json(cart.products);
});

// POST /:cid/product/:pid -> agregar producto (cantidad +1 o nuevo)
router.post('/:cid/product/:pid', async (req, res) => {
  const { cid, pid } = req.params;
  // Verificar que el producto existe
  const product = await pm.getById(pid);
  if (!product) return res.status(404).json({ error: 'Producto no encontrado' });

  const updatedCart = await cm.addProductToCart(cid, pid);
  if (!updatedCart) return res.status(404).json({ error: 'Carrito no encontrado' });
  res.json(updatedCart);
});

module.exports = router;
