
import { createContext, useContext, useEffect, useState } from "react";
import {
    getTransactions,
    addTransaction,
    deleteTransaction
} from "../services/api";

const TransactionContext = createContext();

export const TransactionProvider = ({ children }) => {
    const [transactions, setTransactions] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchTransactions = async () => {
        try {
            const response = await getTransactions();
            setTransactions(response.data);
        } catch (error) {
            console.error("Error fetching transactions:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTransactions();
    }, []);

    const addNewTransaction = async (data) => {
        const response = await addTransaction(data);
        setTransactions(prev => [response.data, ...prev]);
    };

    const removeTransaction = async (id) => {
        await deleteTransaction(id);
        setTransactions(prev => prev.filter(item => item._id !== id));
    };

    const income = transactions
        .filter(t => t.type === "Income")
        .reduce((sum, t) => sum + t.amount, 0);

    const expense = transactions
        .filter(t => t.type === "Expense")
        .reduce((sum, t) => sum + t.amount, 0);

    return (
        <TransactionContext.Provider value={{
            transactions,
            loading,
            income,
            expense,
            balance: income - expense,
            addNewTransaction,
            removeTransaction,
            fetchTransactions
        }}>
            {children}
        </TransactionContext.Provider>
    );
};

export const useTransactions = () => useContext(TransactionContext);
