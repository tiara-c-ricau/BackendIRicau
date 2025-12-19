const fs = require('fs').promises;
const path = require('path');
const dataPath = path.join(__dirname, '..', 'data', 'products.json');

class ProductManager {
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
    // usa crypto.randomUUID si está disponible, si no fallback
    if (typeof require('crypto').randomUUID === 'function') {
      return require('crypto').randomUUID();
    }
    return Date.now().toString() + Math.floor(Math.random() * 1000).toString();
  }

  async getAll() {
    return await this._readFile();
  }

  async getById(id) {
    const items = await this._readFile();
    return items.find(p => p.id === id);
  }

  async add(product) {
    const items = await this._readFile();
    const id = this._generateId();
    const newProduct = {
      id,
      title: product.title || '',
      description: product.description || '',
      code: product.code || '',
      price: Number(product.price) || 0,
      status: product.status !== undefined ? Boolean(product.status) : true,
      stock: Number(product.stock) || 0,
      category: product.category || '',
      thumbnails: Array.isArray(product.thumbnails) ? product.thumbnails : []
    };
    items.push(newProduct);
    await this._writeFile(items);
    return newProduct;
  }

  async update(id, updates) {
    const items = await this._readFile();
    const idx = items.findIndex(p => p.id === id);
    if (idx === -1) return null;
    // No permitir actualizar id
    const { id: _ignore, ...rest } = updates;
    items[idx] = { ...items[idx], ...rest };
    await this._writeFile(items);
    return items[idx];
  }

  async delete(id) {
    const items = await this._readFile();
    const newItems = items.filter(p => p.id !== id);
    if (newItems.length === items.length) return false;
    await this._writeFile(newItems);
    return true;
  }
}

module.exports = ProductManager;
