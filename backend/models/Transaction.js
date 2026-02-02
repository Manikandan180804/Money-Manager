const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema({
  type: {
    type: String,
    required: true,
    enum: ['income', 'expense', 'transfer']
  },
  amount: {
    type: Number,
    required: true
  },
  description: {
    type: String,
    required: true,
    trim: true
  },
  category: {
    type: String,
    required: true
  },
  division: {
    type: String,
    required: true,
    enum: ['Office', 'Personal']
  },
  date: {
    type: Date,
    default: Date.now
  },
  fromAccount: {
    type: String,
    required: true
  },
  toAccount: {
    type: String,
    required: function() { return this.type === 'transfer'; }
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Transaction', transactionSchema);
