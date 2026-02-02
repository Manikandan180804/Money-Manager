import React, { useState, useEffect, useCallback } from 'react';
import { Plus, Wallet, TrendingUp, TrendingDown, DollarSign } from 'lucide-react';
import { transactionApi, accountApi } from './services/api';
import Dashboard from './components/Dashboard';
import TransactionList from './components/TransactionList';
import AddTransactionModal from './components/AddTransactionModal';
import Filters from './components/Filters';

function App() {
  const [transactions, setTransactions] = useState([]);
  const [accounts, setAccounts] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [filters, setFilters] = useState({
    division: '',
    category: '',
    startDate: '',
    endDate: '',
    viewType: 'Monthly'
  });

  const loadData = useCallback(async () => {
    try {
      const [tRes, aRes] = await Promise.all([
        transactionApi.getAll(filters),
        accountApi.getAll()
      ]);
      setTransactions(tRes.data);
      setAccounts(aRes.data);
    } catch (err) {
      console.error('Error loading data:', err);
    }
  }, [filters]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleAddTransaction = async (data) => {
    try {
      await transactionApi.create(data);
      loadData();
    } catch (err) {
      alert(err.response?.data?.message || 'Error adding transaction');
    }
  };

  const handleDeleteTransaction = async (id) => {
    if (window.confirm('Are you sure you want to delete this transaction?')) {
      try {
        await transactionApi.delete(id);
        loadData();
      } catch (err) {
        console.error(err);
      }
    }
  };

  const totalBalance = accounts.reduce((sum, acc) => sum + acc.balance, 0);
  const totalIncome = transactions.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);
  const totalExpense = transactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0);

  return (
    <div className="min-h-screen text-slate-200 p-4 md:p-8 max-w-7xl mx-auto">
      {/* Header */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-6">
        <div className="flex items-center gap-4">
          <img src="/logo.png" alt="Logo" className="w-12 h-12 rounded-xl shadow-lg shadow-primary-500/20" />
          <div>
            <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-emerald-400">
              Money Manager
            </h1>
            <p className="text-gray-400 mt-1">Manage your financial things as easy as pie!</p>
          </div>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="group flex items-center gap-2 bg-primary-600 hover:bg-primary-500 text-white px-6 py-3 rounded-2xl font-bold transition-all shadow-lg shadow-primary-500/20 active:scale-95"
        >
          <div className="bg-white/20 p-1 rounded-lg group-hover:rotate-90 transition-transform">
            <Plus size={20} />
          </div>
          Add Transaction
        </button>
      </header>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="glass-card p-6 rounded-3xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform">
            <Wallet size={80} />
          </div>
          <p className="text-gray-400 text-sm font-medium uppercase tracking-wider">Total Balance</p>
          <h2 className="text-3xl font-bold mt-2 text-white">${totalBalance.toLocaleString()}</h2>
          <div className="mt-4 flex gap-2">
            {accounts.map(acc => (
              <span key={acc._id} className="text-xs px-2 py-1 bg-white/5 rounded-md border border-white/10">
                {acc.name}: ${acc.balance}
              </span>
            ))}
          </div>
        </div>

        <div className="glass-card p-6 rounded-3xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 text-green-400 group-hover:scale-110 transition-transform">
            <TrendingUp size={80} />
          </div>
          <p className="text-gray-400 text-sm font-medium uppercase tracking-wider">Total Income</p>
          <h2 className="text-3xl font-bold mt-2 text-green-400">+${totalIncome.toLocaleString()}</h2>
        </div>

        <div className="glass-card p-6 rounded-3xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 text-red-400 group-hover:scale-110 transition-transform">
            <TrendingDown size={80} />
          </div>
          <p className="text-gray-400 text-sm font-medium uppercase tracking-wider">Total Expenses</p>
          <h2 className="text-3xl font-bold mt-2 text-red-400">-${totalExpense.toLocaleString()}</h2>
        </div>
      </div>

      <Filters
        filters={filters}
        setFilters={setFilters}
        onReset={() => setFilters({ division: '', category: '', startDate: '', endDate: '', viewType: 'Monthly' })}
      />

      <div className="space-y-10">
        <Dashboard transactions={transactions} viewType={filters.viewType} />

        <div>
          <h3 className="text-2xl font-bold mb-6 flex items-center gap-3 text-white">
            <DollarSign className="text-primary-500" /> Recent Transactions
          </h3>
          <TransactionList
            transactions={transactions}
            onDelete={handleDeleteTransaction}
            onEdit={(t) => {
              // Implementation of edit could be setting the form data and opening modal
              // For simplicity, we'll focus on the restriction logic in the list
              alert('Edit feature: Modal would open with pre-filled data. Check 12h restriction.');
            }}
          />
        </div>
      </div>

      <AddTransactionModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAdd={handleAddTransaction}
      />
    </div>
  );
}

export default App;
