require('dotenv').config();
const mongoose = require('mongoose');
const Transaction = require('./models/Transaction');
const Account = require('./models/Account');

const MONGODB_URI = process.env.MONGODB_URI;

const seed = async () => {
    try {
        await mongoose.connect(MONGODB_URI);

        // Clear existing
        await Transaction.deleteMany({});
        await Account.deleteMany({});

        // Create Accounts
        const accounts = await Account.insertMany([
            { name: 'Cash', balance: 500 },
            { name: 'Bank Account', balance: 5000 },
            { name: 'Credit Card', balance: -200 }
        ]);

        // Create Sample Transactions
        await Transaction.insertMany([
            {
                type: 'income',
                amount: 3000,
                description: 'Monthly Salary',
                category: 'Salary',
                division: 'Personal',
                date: new Date(new Date().setDate(new Date().getDate() - 5)),
                fromAccount: 'Bank Account'
            },
            {
                type: 'expense',
                amount: 50,
                description: 'Office Lunch',
                category: 'Food',
                division: 'Office',
                date: new Date(new Date().setDate(new Date().getDate() - 3)),
                fromAccount: 'Cash'
            },
            {
                type: 'expense',
                amount: 30,
                description: 'Gas for car',
                category: 'Fuel',
                division: 'Personal',
                date: new Date(new Date().setDate(new Date().getDate() - 1)),
                fromAccount: 'Credit Card'
            },
            {
                type: 'transfer',
                amount: 100,
                description: 'ATM Withdrawal',
                category: 'Other',
                division: 'Personal',
                date: new Date(),
                fromAccount: 'Bank Account',
                toAccount: 'Cash'
            }
        ]);

        console.log('Database Seeded!');
        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

seed();
