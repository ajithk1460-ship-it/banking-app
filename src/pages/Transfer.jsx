import { useState } from 'react';
import { useBanking } from '../context/BankingContext';
import { MainLayout } from '../components/Layout/MainLayout';
import { Card } from '../components/UI/Card';
import { Button } from '../components/UI/Button';
import { Input } from '../components/UI/Input';
import { ArrowRight, CheckCircle, AlertCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Transfer() {
    const { accounts, transfer } = useBanking();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        fromAccount: 'checking',
        toAccount: '',
        amount: '',
        description: ''
    });
    const [status, setStatus] = useState({ type: '', message: '' });

    const handleSubmit = (e) => {
        e.preventDefault();
        setStatus({ type: '', message: '' });

        if (!formData.amount || isNaN(formData.amount) || parseFloat(formData.amount) <= 0) {
            setStatus({ type: 'error', message: 'Please enter a valid amount' });
            return;
        }

        try {
            transfer(formData.fromAccount, formData.toAccount, parseFloat(formData.amount));
            setStatus({ type: 'success', message: 'Transfer successful!' });
            setTimeout(() => navigate('/dashboard'), 2000);
        } catch (err) {
            setStatus({ type: 'error', message: err.message || 'Transfer failed' });
        }
    };

    return (
        <MainLayout>
            <div className="max-w-2xl mx-auto">
                <h1 className="text-2xl font-bold text-slate-900 mb-6">Transfer Funds</h1>

                <Card>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-2">From Account</label>
                            <select
                                className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                                value={formData.fromAccount}
                                onChange={(e) => setFormData({ ...formData, fromAccount: e.target.value })}
                            >
                                {Object.values(accounts).map(acc => (
                                    <option key={acc.id} value={Object.keys(accounts).find(key => accounts[key].id === acc.id)}>
                                        {acc.name} - ₹{acc.balance.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <Input
                            label="To Account (Name or ID)"
                            placeholder="e.g. John Doe or sav_456"
                            value={formData.toAccount}
                            onChange={(e) => setFormData({ ...formData, toAccount: e.target.value })}
                            required
                        />

                        <Input
                            label="Amount"
                            type="number"
                            step="0.01"
                            placeholder="0.00"
                            value={formData.amount}
                            onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                            required
                        />

                        <Input
                            label="Description (Optional)"
                            placeholder="e.g. Rent for January"
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        />

                        {status.message && (
                            <div className={`p-4 rounded-lg flex items-center gap-3 ${status.type === 'success' ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'
                                }`}>
                                {status.type === 'success' ? <CheckCircle className="w-5 h-5" /> : <AlertCircle className="w-5 h-5" />}
                                {status.message}
                            </div>
                        )}

                        <Button type="submit" className="w-full flex items-center justify-center gap-2">
                            Send Money <ArrowRight className="w-4 h-4" />
                        </Button>
                    </form>
                </Card>
            </div>
        </MainLayout>
    );
}
