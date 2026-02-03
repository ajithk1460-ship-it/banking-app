import { createContext, useContext, useState, useEffect } from 'react';

const BankingContext = createContext(null);

const INITIAL_DATA = {
    accounts: {
        checking: { id: 'chk_123', name: 'Current Account', balance: 54305.50, number: '**** 4567' },
        savings: { id: 'sav_456', name: 'Savings Account', balance: 125000.00, number: '**** 8901' },
    },
    transactions: [
        { id: 1, type: 'debit', amount: 1200.00, description: 'Grocery Store', date: new Date().toISOString(), category: 'Food' },
        { id: 2, type: 'credit', amount: 35000.00, description: 'Salary Deposit', date: new Date(Date.now() - 86400000).toISOString(), category: 'Income' },
        { id: 3, type: 'debit', amount: 500.00, description: 'Petrol Pump', date: new Date(Date.now() - 172800000).toISOString(), category: 'Transport' },
    ]
};

export function BankingProvider({ children }) {
    const [state, setState] = useState(() => {
        const stored = localStorage.getItem('banking_data');
        return stored ? JSON.parse(stored) : INITIAL_DATA;
    });

    useEffect(() => {
        localStorage.setItem('banking_data', JSON.stringify(state));
    }, [state]);

    const transfer = (fromAccount, toAccount, amount) => {
        // Basic implementation for simulation
        setState(prev => {
            // Deep copy to avoid mutation
            const newState = JSON.parse(JSON.stringify(prev));

            // Ideally check balances etc.
            if (newState.accounts[fromAccount].balance < amount) {
                throw new Error('Insufficient funds');
            }

            newState.accounts[fromAccount].balance -= amount;
            // In a real app we'd find the toAccount. 
            // For this simulation, if sending to 'external', we just deduct.
            // If sending between internal accounts (chk->sav), we add.

            if (newState.accounts[toAccount]) {
                newState.accounts[toAccount].balance += amount;
            }

            // Add transaction
            newState.transactions.unshift({
                id: Date.now(),
                type: 'debit',
                amount: parseFloat(amount),
                description: `Transfer to ${toAccount}`,
                date: new Date().toISOString(),
                category: 'Transfer'
            });

            return newState;
        });
    };

    return (
        <BankingContext.Provider value={{ ...state, transfer }}>
            {children}
        </BankingContext.Provider>
    );
}

export const useBanking = () => useContext(BankingContext);
