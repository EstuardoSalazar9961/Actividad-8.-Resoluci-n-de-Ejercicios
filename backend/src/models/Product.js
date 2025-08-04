// Modelo de Producto
const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  nombre: { type: String, required: true },
  descripcion: { type: String },
  categoriaId: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: true },
  stock: { type: Number, default: 0 },
  precio: { type: Number, required: true }
});

module.exports = mongoose.model('Product', productSchema);
