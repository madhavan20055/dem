const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema({
  name: { type: String, required: true },
  author: { type: String, required: true },
  price: { type: Number, required: true },
  Nos: { type: Number, required: true, min: 0 }
}, { timestamps: true });

module.exports = mongoose.model('Book', bookSchema);
