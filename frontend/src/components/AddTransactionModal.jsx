import React, { useState, useEffect } from 'react';
import { X, Plus, Minus, ArrowLeftRight } from 'lucide-react';
import { accountApi } from '../services/api';

const AddTransactionModal = ({ isOpen, onClose, onAdd }) => {
    const [activeTab, setActiveTab] = useState('expense');
    const [accounts, setAccounts] = useState([]);
    const [formData, setFormData] = useState({
        amount: '',
        description: '',
        category: 'Food',
        division: 'Personal',
        date: new Date().toISOString().slice(0, 16), // datetime-local format
        fromAccount: '',
        toAccount: '',
    });

    useEffect(() => {
        if (isOpen) {
            loadAccounts();
        }
    }, [isOpen]);

    const loadAccounts = async () => {
        try {
            const res = await accountApi.getAll();
            setAccounts(res.data);
            if (res.data.length > 0) {
                setFormData(prev => ({ ...prev, fromAccount: res.data[0].name }));
            }
        } catch (err) {
            console.error(err);
        }
    };

    const categories = ['Fuel', 'Movie', 'Food', 'Loan', 'Medical', 'Shopping', 'Rent', 'Salary', 'Gift', 'Other'];

    const handleSubmit = (e) => {
        e.preventDefault();
        onAdd({
            ...formData,
            type: activeTab,
            amount: parseFloat(formData.amount),
        });
        setFormData({
            amount: '',
            description: '',
            category: 'Food',
            division: 'Personal',
            date: new Date().toISOString().slice(0, 16),
            fromAccount: accounts[0]?.name || '',
            toAccount: '',
        });
        onClose();
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <div className="glass-card w-full max-w-lg rounded-3xl overflow-hidden animate-slide-up">
                {/* Tabs */}
                <div className="flex border-b border-white/10">
                    {[
                        { id: 'expense', label: 'Expense', icon: Minus, color: 'text-red-400' },
                        { id: 'income', label: 'Income', icon: Plus, color: 'text-green-400' },
                        { id: 'transfer', label: 'Transfer', icon: ArrowLeftRight, color: 'text-blue-400' }
                    ].map(tab => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`flex-1 flex items-center justify-center gap-2 py-4 font-semibold transition-all ${activeTab === tab.id ? 'bg-white/5 border-b-2 border-primary-500' : 'hover:bg-white/5'
                                }`}
                        >
                            <tab.icon size={18} className={tab.color} />
                            <span className={activeTab === tab.id ? 'text-white' : 'text-gray-400'}>{tab.label}</span>
                        </button>
                    ))}
                    <button onClick={onClose} className="p-4 text-gray-400 hover:text-white">
                        <X size={24} />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1">
                            <label className="text-sm text-gray-400">Amount</label>
                            <input
                                type="number"
                                required
                                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-white focus:outline-none focus:border-primary-500"
                                value={formData.amount}
                                onChange={e => setFormData({ ...formData, amount: e.target.value })}
                                placeholder="0.00"
                            />
                        </div>
                        <div className="space-y-1">
                            <label className="text-sm text-gray-400">Date & Time</label>
                            <input
                                type="datetime-local"
                                required
                                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-white focus:outline-none focus:border-primary-500"
                                value={formData.date}
                                onChange={e => setFormData({ ...formData, date: e.target.value })}
                            />
                        </div>
                    </div>

                    <div className="space-y-1">
                        <label className="text-sm text-gray-400">Description</label>
                        <input
                            type="text"
                            required
                            maxLength="50"
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-white focus:outline-none focus:border-primary-500"
                            value={formData.description}
                            onChange={e => setFormData({ ...formData, description: e.target.value })}
                            placeholder="What was this for?"
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1">
                            <label className="text-sm text-gray-400">Category</label>
                            <select
                                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-white focus:outline-none focus:border-primary-500"
                                value={formData.category}
                                onChange={e => setFormData({ ...formData, category: e.target.value })}
                            >
                                {categories.map(cat => <option key={cat} value={cat} className="bg-slate-800">{cat}</option>)}
                            </select>
                        </div>
                        <div className="space-y-1">
                            <label className="text-sm text-gray-400">Division</label>
                            <div className="flex gap-2">
                                {['Personal', 'Office'].map(div => (
                                    <button
                                        key={div}
                                        type="button"
                                        onClick={() => setFormData({ ...formData, division: div })}
                                        className={`flex-1 py-2 rounded-xl border transition-all ${formData.division === div ? 'bg-primary-500/20 border-primary-500 text-primary-400' : 'bg-white/5 border-white/10 text-gray-400'
                                            }`}
                                    >
                                        {div}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1">
                            <label className="text-sm text-gray-400">{activeTab === 'transfer' ? 'From Account' : 'Account'}</label>
                            <select
                                required
                                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-white focus:outline-none focus:border-primary-500"
                                value={formData.fromAccount}
                                onChange={e => setFormData({ ...formData, fromAccount: e.target.value })}
                            >
                                <option value="" disabled className="bg-slate-800">Select Account</option>
                                {accounts.map(acc => <option key={acc._id} value={acc.name} className="bg-slate-800">{acc.name}</option>)}
                            </select>
                        </div>
                        {activeTab === 'transfer' && (
                            <div className="space-y-1">
                                <label className="text-sm text-gray-400">To Account</label>
                                <select
                                    required
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-white focus:outline-none focus:border-primary-500"
                                    value={formData.toAccount}
                                    onChange={e => setFormData({ ...formData, toAccount: e.target.value })}
                                >
                                    <option value="" disabled className="bg-slate-800">Select Account</option>
                                    {accounts.map(acc => <option key={acc._id} value={acc.name} className="bg-slate-800">{acc.name}</option>)}
                                </select>
                            </div>
                        )}
                    </div>

                    <button
                        type="submit"
                        className="w-full py-3 mt-4 bg-primary-600 hover:bg-primary-500 text-white font-bold rounded-xl shadow-lg shadow-primary-500/20 transition-all active:scale-95"
                    >
                        Add {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default AddTransactionModal;
