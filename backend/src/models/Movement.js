// Modelo de Movimiento
const mongoose = require('mongoose');

const movementSchema = new mongoose.Schema({
  productoId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
  tipo: { type: String, enum: ['ingreso', 'salida'], required: true },
  cantidad: { type: Number, required: true },
  fecha: { type: Date, default: Date.now },
  usuarioId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }
});

module.exports = mongoose.model('Movement', movementSchema);
