import { useBanking } from '../context/BankingContext';
import { useNavigate } from 'react-router-dom';
import { MainLayout } from '../components/Layout/MainLayout';
import { Card } from '../components/UI/Card';
import { Button } from '../components/UI/Button';
import { ArrowUpRight, ArrowDownLeft, Wallet, TrendingUp } from 'lucide-react';

export default function Dashboard() {
    const { accounts, transactions } = useBanking();
    const navigate = useNavigate();
    const totalBalance = Object.values(accounts).reduce((acc, curr) => acc + curr.balance, 0);

    return (
        <MainLayout>
            <div className="space-y-8">
                {/* Header Section */}
                <div className="flex items-end justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
                        <p className="text-slate-500 mt-1">Overview of your financial status</p>
                    </div>
                    <Button
                        variant="primary"
                        className="flex items-center gap-2"
                        onClick={() => navigate('/transfer')}
                    >
                        <ArrowUpRight className="w-4 h-4" />
                        Quick Transfer
                    </Button>
                </div>

                {/* Account Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {/* Total Balance Summary */}
                    <div className="bg-slate-900 rounded-xl p-6 text-white shadow-lg shadow-slate-900/10">
                        <div className="flex items-center justify-between mb-8">
                            <div className="p-3 bg-slate-800 rounded-lg">
                                <Wallet className="w-6 h-6 text-emerald-400" />
                            </div>
                            <span className="text-sm font-medium text-slate-400">Total Net Worth</span>
                        </div>
                        <div>
                            <p className="text-3xl font-bold">₹{totalBalance.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</p>
                            <div className="flex items-center gap-2 mt-2 text-emerald-400 text-sm">
                                <TrendingUp className="w-4 h-4" />
                                <span>+2.4% this month</span>
                            </div>
                        </div>
                    </div>

                    {/* Individual Accounts */}
                    {Object.values(accounts).map((account) => (
                        <Card key={account.id} className="border-t-4 border-t-emerald-500">
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <h3 className="font-semibold text-slate-900">{account.name}</h3>
                                    <p className="text-sm text-slate-500">{account.number}</p>
                                </div>
                                <div className="p-2 bg-emerald-50 rounded-lg">
                                    <span className="text-xs font-bold text-emerald-700">ACTIVE</span>
                                </div>
                            </div>
                            <div className="pt-4 border-t border-slate-100">
                                <p className="text-2xl font-bold text-slate-900">
                                    ₹{account.balance.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                                </p>
                                <div className="flex justify-between items-center mt-4">
                                    <span className="text-xs text-slate-500">Available Balance</span>
                                    <button className="text-sm font-medium text-emerald-600 hover:text-emerald-700">View Details</button>
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>

                {/* Recent Transactions */}
                <div className="mt-8">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-lg font-bold text-slate-900">Recent Transactions</h2>
                        <button className="text-sm font-medium text-emerald-600 hover:text-emerald-700">View All</button>
                    </div>
                    <Card className="p-0 overflow-hidden">
                        <div className="divide-y divide-slate-100">
                            {transactions.slice(0, 5).map((tx) => (
                                <div key={tx.id} className="p-4 flex items-center justify-between hover:bg-slate-50 transition-colors">
                                    <div className="flex items-center gap-4">
                                        <div className={`p-2 rounded-full ${tx.type === 'credit' ? 'bg-emerald-100 text-emerald-600' : 'bg-red-100 text-red-600'}`}>
                                            {tx.type === 'credit' ? <ArrowDownLeft className="w-5 h-5" /> : <ArrowUpRight className="w-5 h-5" />}
                                        </div>
                                        <div>
                                            <p className="font-medium text-slate-900">{tx.description}</p>
                                            <p className="text-xs text-slate-500">{new Date(tx.date).toLocaleDateString()}</p>
                                        </div>
                                    </div>
                                    <span className={`font-semibold ${tx.type === 'credit' ? 'text-emerald-600' : 'text-slate-900'}`}>
                                        {tx.type === 'credit' ? '+' : '-'}₹{tx.amount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </Card>
                </div>
            </div>
        </MainLayout>
    );
}
