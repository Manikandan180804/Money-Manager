import React, { useMemo } from 'react';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
    ArcElement,
    PointElement,
    LineElement,
} from 'chart.js';
import { Bar, Doughnut } from 'react-chartjs-2';

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
    ArcElement,
    PointElement,
    LineElement
);

const Dashboard = ({ transactions, viewType }) => {
    const chartData = useMemo(() => {
        // Process transactions based on viewType (Weekly, Monthly, Yearly)
        // For now, let's group by date
        const incomeData = {};
        const expenseData = {};

        transactions.forEach(t => {
            const date = new Date(t.date).toLocaleDateString();
            if (t.type === 'income') {
                incomeData[date] = (incomeData[date] || 0) + t.amount;
            } else if (t.type === 'expense') {
                expenseData[date] = (expenseData[date] || 0) + t.amount;
            }
        });

        const labels = [...new Set([...Object.keys(incomeData), ...Object.keys(expenseData)])].sort();

        return {
            labels,
            datasets: [
                {
                    label: 'Income',
                    data: labels.map(l => incomeData[l] || 0),
                    backgroundColor: 'rgba(34, 197, 94, 0.6)',
                    borderColor: 'rgb(34, 197, 94)',
                    borderWidth: 1,
                },
                {
                    label: 'Expense',
                    data: labels.map(l => expenseData[l] || 0),
                    backgroundColor: 'rgba(239, 68, 68, 0.6)',
                    borderColor: 'rgb(239, 68, 68)',
                    borderWidth: 1,
                }
            ]
        };
    }, [transactions, viewType]);

    const categoryData = useMemo(() => {
        const cats = {};
        transactions.filter(t => t.type === 'expense').forEach(t => {
            cats[t.category] = (cats[t.category] || 0) + t.amount;
        });

        return {
            labels: Object.keys(cats),
            datasets: [{
                data: Object.values(cats),
                backgroundColor: [
                    '#6366f1', '#ec4899', '#f59e0b', '#10b981', '#ef4444', '#06b6d4'
                ],
            }]
        };
    }, [transactions]);

    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-fade-in">
            <div className="glass-card p-6 rounded-2xl">
                <h3 className="text-xl font-semibold mb-4 text-white">Income vs Expense ({viewType})</h3>
                <Bar data={chartData} options={{
                    responsive: true,
                    scales: {
                        y: { beginAtZero: true, grid: { color: 'rgba(255,255,255,0.1)' } },
                        x: { grid: { display: false } }
                    },
                    plugins: { legend: { labels: { color: 'white' } } }
                }} />
            </div>

            <div className="glass-card p-6 rounded-2xl">
                <h3 className="text-xl font-semibold mb-4 text-white">Expenses by Category</h3>
                <div className="max-w-[300px] mx-auto">
                    <Doughnut data={categoryData} options={{
                        plugins: { legend: { position: 'bottom', labels: { color: 'white' } } }
                    }} />
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
