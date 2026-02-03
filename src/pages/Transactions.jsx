import { useBanking } from '../context/BankingContext';
import { MainLayout } from '../components/Layout/MainLayout';
import { Card } from '../components/UI/Card';
import { ArrowUpRight, ArrowDownLeft, Search, Filter } from 'lucide-react';
import { useState } from 'react';

export default function Transactions() {
    const { transactions } = useBanking();
    const [filter, setFilter] = useState('');

    const filteredTransactions = transactions.filter(tx =>
        tx.description.toLowerCase().includes(filter.toLowerCase()) ||
        tx.category.toLowerCase().includes(filter.toLowerCase())
    );

    return (
        <MainLayout>
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <h1 className="text-2xl font-bold text-slate-900">Transaction History</h1>
                    <div className="flex gap-2">
                        <div className="relative">
                            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                            <input
                                type="text"
                                placeholder="Search..."
                                className="pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                                value={filter}
                                onChange={(e) => setFilter(e.target.value)}
                            />
                        </div>
                        <button className="p-2 border border-slate-300 rounded-lg hover:bg-slate-50">
                            <Filter className="w-5 h-5 text-slate-600" />
                        </button>
                    </div>
                </div>

                <Card className="overflow-hidden">
                    <table className="w-full text-left">
                        <thead className="bg-slate-50 border-b border-slate-200">
                            <tr>
                                <th className="px-6 py-4 font-medium text-slate-500">Transaction</th>
                                <th className="px-6 py-4 font-medium text-slate-500">Category</th>
                                <th className="px-6 py-4 font-medium text-slate-500">Date</th>
                                <th className="px-6 py-4 font-medium text-slate-500 text-right">Amount</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {filteredTransactions.map((tx) => (
                                <tr key={tx.id} className="hover:bg-slate-50 transition-colors">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className={`p-2 rounded-full ${tx.type === 'credit' ? 'bg-emerald-100 text-emerald-600' : 'bg-red-100 text-red-600'}`}>
                                                {tx.type === 'credit' ? <ArrowDownLeft className="w-4 h-4" /> : <ArrowUpRight className="w-4 h-4" />}
                                            </div>
                                            <span className="font-medium text-slate-900">{tx.description}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-slate-500">
                                        <span className="px-2 py-1 bg-slate-100 rounded text-xs font-medium text-slate-600">
                                            {tx.category}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-slate-500 text-sm">
                                        {new Date(tx.date).toLocaleDateString()}
                                    </td>
                                    <td className={`px-6 py-4 text-right font-medium ${tx.type === 'credit' ? 'text-emerald-600' : 'text-slate-900'}`}>
                                        {tx.type === 'credit' ? '+' : '-'}₹{tx.amount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    {filteredTransactions.length === 0 && (
                        <div className="p-10 text-center text-slate-500">
                            No transactions found.
                        </div>
                    )}
                </Card>
            </div>
        </MainLayout>
    );
}
