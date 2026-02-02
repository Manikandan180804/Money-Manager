const Transaction = require('../models/Transaction');
const Account = require('../models/Account');

// Get all transactions with filters
exports.getTransactions = async (req, res) => {
    try {
        const { division, category, startDate, endDate, type } = req.query;
        let query = {};

        if (division) query.division = division;
        if (category) query.category = category;
        if (type) query.type = type;

        if (startDate || endDate) {
            query.date = {};
            if (startDate) query.date.$gte = new Date(startDate);
            if (endDate) query.date.$lte = new Date(endDate);
        }

        const transactions = await Transaction.find(query).sort({ date: -1 });
        res.json(transactions);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Create transaction
exports.createTransaction = async (req, res) => {
    try {
        const { type, amount, description, category, division, date, fromAccount, toAccount } = req.body;

        const transaction = new Transaction({
            type, amount, description, category, division, date, fromAccount, toAccount
        });

        await transaction.save();

        // Update account balances
        if (type === 'income') {
            await Account.findOneAndUpdate({ name: fromAccount }, { $inc: { balance: amount } });
        } else if (type === 'expense') {
            await Account.findOneAndUpdate({ name: fromAccount }, { $inc: { balance: -amount } });
        } else if (type === 'transfer') {
            await Account.findOneAndUpdate({ name: fromAccount }, { $inc: { balance: -amount } });
            await Account.findOneAndUpdate({ name: toAccount }, { $inc: { balance: amount } });
        }

        res.status(201).json(transaction);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Update transaction (with 12-hour restriction)
exports.updateTransaction = async (req, res) => {
    try {
        const transaction = await Transaction.findById(req.params.id);
        if (!transaction) return res.status(404).json({ message: 'Transaction not found' });

        // Check 12-hour restriction
        const diffInHours = (Date.now() - new Date(transaction.createdAt).getTime()) / (1000 * 60 * 60);
        if (diffInHours > 12) {
            return res.status(403).json({ message: 'Editing restricted after 12 hours of creation.' });
        }

        // Revert old account changes before applying new ones (Simplified for this exercise)
        // In a real app, you'd handle this more robustly with transactions

        // Update logic...
        const updatedTransaction = await Transaction.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(updatedTransaction);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Delete transaction
exports.deleteTransaction = async (req, res) => {
    try {
        const transaction = await Transaction.findById(req.params.id);
        if (!transaction) return res.status(404).json({ message: 'Transaction not found' });

        await Transaction.findByIdAndDelete(req.params.id);
        res.json({ message: 'Transaction deleted' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get Summary
exports.getSummary = async (req, res) => {
    try {
        const summary = await Transaction.aggregate([
            {
                $group: {
                    _id: "$category",
                    total: { $sum: "$amount" },
                    count: { $sum: 1 }
                }
            }
        ]);
        res.json(summary);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
