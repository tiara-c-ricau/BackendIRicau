const fs = require('fs').promises;
const path = require('path');
const dataPath = path.join(__dirname, '..', 'data', 'carts.json');

class CartManager {
  constructor(file = dataPath) {
    this.file = file;
  }

  async _readFile() {
    try {
      const content = await fs.readFile(this.file, 'utf8');
      return JSON.parse(content || '[]');
    } catch (err) {
      if (err.code === 'ENOENT') {
        await this._writeFile([]);
        return [];
      }
      throw err;
    }
  }

  async _writeFile(data) {
    await fs.writeFile(this.file, JSON.stringify(data, null, 2));
  }

  _generateId() {
    if (typeof require('crypto').randomUUID === 'function') {
      return require('crypto').randomUUID();
    }
    return Date.now().toString() + Math.floor(Math.random() * 1000).toString();
  }

  async createCart() {
    const carts = await this._readFile();
    const newCart = {
      id: this._generateId(),
      products: []
    };
    carts.push(newCart);
    await this._writeFile(carts);
    return newCart;
  }

  async getCartById(id) {
    const carts = await this._readFile();
    return carts.find(c => c.id === id);
  }

  async addProductToCart(cartId, productId) {
    const carts = await this._readFile();
    const idx = carts.findIndex(c => c.id === cartId);
    if (idx === -1) return null;
    const cart = carts[idx];

    const existing = cart.products.find(p => p.product === productId);
    if (existing) {
      existing.quantity = Number(existing.quantity) + 1;
    } else {
      cart.products.push({ product: productId, quantity: 1 });
    }

    carts[idx] = cart;
    await this._writeFile(carts);
    return cart;
  }
}

module.exports = CartManager;
