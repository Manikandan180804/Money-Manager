import React from 'react';
import { Filter, Calendar, Search } from 'lucide-react';

const Filters = ({ filters, setFilters, onReset }) => {
    const categories = ['All', 'Fuel', 'Movie', 'Food', 'Loan', 'Medical', 'Shopping', 'Rent', 'Salary', 'Gift', 'Other'];

    return (
        <div className="glass-card p-6 rounded-2xl mb-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {/* Date Range */}
                <div className="space-y-2">
                    <label className="text-xs font-semibold text-gray-400 uppercase flex items-center gap-2">
                        <Calendar size={14} /> Date Range
                    </label>
                    <div className="flex gap-2">
                        <input
                            type="date"
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-primary-500"
                            value={filters.startDate}
                            onChange={e => setFilters({ ...filters, startDate: e.target.value })}
                        />
                        <input
                            type="date"
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-primary-500"
                            value={filters.endDate}
                            onChange={e => setFilters({ ...filters, endDate: e.target.value })}
                        />
                    </div>
                </div>

                {/* Division */}
                <div className="space-y-2">
                    <label className="text-xs font-semibold text-gray-400 uppercase flex items-center gap-2">
                        <Filter size={14} /> Division
                    </label>
                    <select
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-primary-500"
                        value={filters.division}
                        onChange={e => setFilters({ ...filters, division: e.target.value })}
                    >
                        <option value="" className="bg-slate-800">All Divisions</option>
                        <option value="Personal" className="bg-slate-800">Personal</option>
                        <option value="Office" className="bg-slate-800">Office</option>
                    </select>
                </div>

                {/* Category */}
                <div className="space-y-2">
                    <label className="text-xs font-semibold text-gray-400 uppercase flex items-center gap-2">
                        <Search size={14} /> Category
                    </label>
                    <select
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-primary-500"
                        value={filters.category}
                        onChange={e => setFilters({ ...filters, category: e.target.value })}
                    >
                        {categories.map(cat => (
                            <option key={cat} value={cat === 'All' ? '' : cat} className="bg-slate-800">{cat}</option>
                        ))}
                    </select>
                </div>

                {/* View Type (For Charts) */}
                <div className="space-y-2">
                    <label className="text-xs font-semibold text-gray-400 uppercase flex items-center gap-2">
                        Chart View
                    </label>
                    <select
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-primary-500"
                        value={filters.viewType}
                        onChange={e => setFilters({ ...filters, viewType: e.target.value })}
                    >
                        <option value="Weekly" className="bg-slate-800">Weekly</option>
                        <option value="Monthly" className="bg-slate-800">Monthly</option>
                        <option value="Yearly" className="bg-slate-800">Yearly</option>
                    </select>
                </div>
            </div>

            <div className="flex justify-end mt-4">
                <button
                    onClick={onReset}
                    className="text-xs text-gray-400 hover:text-white underline transition-colors"
                >
                    Reset Filters
                </button>
            </div>
        </div>
    );
};

export default Filters;
