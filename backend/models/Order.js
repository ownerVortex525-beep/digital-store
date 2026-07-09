const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  phone: { type: String, required: true },
  email: { type: String, required: true },
  customPassword: { type: String, required: true },
  productType: { type: String, required: true },
  status: { type: String, default: 'Pending' }, // Abhi ke liye Pending
  date: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Order', orderSchema);