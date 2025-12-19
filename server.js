const express = require('express');
const productsRouter = require('./routers/products.router');
const cartsRouter = require('./routers/carts.router');
const path = require('path');

const app = express();
const PORT = 8080;

// middlewares
app.use(express.json());

// Routers (con prefijo solicitado)
app.use('/api/products', productsRouter);
app.use('/api/carts', cartsRouter);

// Ruta base para ver que está corriendo
app.get('/', (req, res) => {
  res.send('API de Productos y Carritos - servidor corriendo');
});

app.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});
