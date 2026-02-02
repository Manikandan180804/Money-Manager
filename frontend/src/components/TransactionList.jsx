import React from 'react';
import { Edit2, Trash2, ArrowUpRight, ArrowDownLeft, Repeat } from 'lucide-react';
import { format } from 'date-fns';

const TransactionList = ({ transactions, onEdit, onDelete }) => {
    const isEditable = (createdAt) => {
        const diff = (Date.now() - new Date(createdAt).getTime()) / (1000 * 60 * 60);
        return diff <= 12;
    };

    return (
        <div className="glass-card rounded-2xl overflow-hidden animate-fade-in">
            <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead>
                        <tr className="bg-white/5 text-gray-400 text-sm uppercase">
                            <th className="px-6 py-4">Date</th>
                            <th className="px-6 py-4">Description</th>
                            <th className="px-6 py-4">Category</th>
                            <th className="px-6 py-4">Division</th>
                            <th className="px-6 py-4 text-right">Amount</th>
                            <th className="px-6 py-4 text-center">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                        {transactions.map((t) => (
                            <tr key={t._id} className="hover:bg-white/5 transition-colors">
                                <td className="px-6 py-4 text-gray-300">
                                    {format(new Date(t.date), 'MMM dd, HH:mm')}
                                </td>
                                <td className="px-6 py-4 font-medium text-white">
                                    <div className="flex items-center gap-2">
                                        {t.type === 'income' ? <ArrowDownLeft className="text-green-400" size={16} /> :
                                            t.type === 'expense' ? <ArrowUpRight className="text-red-400" size={16} /> :
                                                <Repeat className="text-blue-400" size={16} />}
                                        {t.description}
                                    </div>
                                    <div className="text-xs text-gray-500 ml-6">{t.fromAccount} {t.toAccount && `→ ${t.toAccount}`}</div>
                                </td>
                                <td className="px-6 py-4">
                                    <span className="px-3 py-1 bg-white/5 rounded-full text-xs text-gray-300 border border-white/10">
                                        {t.category}
                                    </span>
                                </td>
                                <td className="px-6 py-4">
                                    <span className={`px-3 py-1 rounded-full text-xs ${t.division === 'Office' ? 'bg-orange-500/10 text-orange-400 border border-orange-500/20' : 'bg-purple-500/10 text-purple-400 border border-purple-500/20'
                                        }`}>
                                        {t.division}
                                    </span>
                                </td>
                                <td className={`px-6 py-4 text-right font-bold ${t.type === 'income' ? 'text-green-400' : t.type === 'expense' ? 'text-red-400' : 'text-blue-400'
                                    }`}>
                                    {t.type === 'expense' ? '-' : t.type === 'income' ? '+' : ''}${t.amount.toLocaleString()}
                                </td>
                                <td className="px-6 py-4 text-center">
                                    <div className="flex justify-center gap-2">
                                        {isEditable(t.createdAt) && (
                                            <button
                                                onClick={() => onEdit(t)}
                                                className="p-2 text-primary-400 hover:bg-primary-500/10 rounded-lg transition-colors"
                                                title="Edit within 12 hours"
                                            >
                                                <Edit2 size={16} />
                                            </button>
                                        )}
                                        <button
                                            onClick={() => onDelete(t._id)}
                                            className="p-2 text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                        {transactions.length === 0 && (
                            <tr>
                                <td colSpan="6" className="px-6 py-12 text-center text-gray-500">
                                    No transactions found.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default TransactionList;
