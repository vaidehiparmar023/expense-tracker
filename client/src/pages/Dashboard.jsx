
import { useTransactions } from "../context/TransactionContext";
import { Trash2, TrendingUp, TrendingDown, Wallet } from "lucide-react";

function Dashboard() {
    const { transactions, income, expense, balance, removeTransaction, loading } = useTransactions();

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to delete this transaction?")) {
            try {
                await removeTransaction(id);
            } catch (error) {
                alert("Unable to delete transaction");
            }
        }
    };

    if (loading) return <h2>Loading transactions...</h2>;

    return (
        <div className="page">
            <h1>Dashboard</h1>
            <p className="subtitle">Your financial overview</p>

            <div className="summary-cards">
                <div className="summary-card">
                    <Wallet />
                    <h3>Total Balance</h3>
                    <h2>₹{balance.toLocaleString("en-IN")}</h2>
                </div>

                <div className="summary-card income-card">
                    <TrendingUp />
                    <h3>Total Income</h3>
                    <h2>₹{income.toLocaleString("en-IN")}</h2>
                </div>

                <div className="summary-card expense-card">
                    <TrendingDown />
                    <h3>Total Expense</h3>
                    <h2>₹{expense.toLocaleString("en-IN")}</h2>
                </div>
            </div>

            <div className="transaction-section">
                <h2>Recent Transactions</h2>

                {transactions.length === 0 ? (
                    <p className="empty">No transactions found. Add your first transaction!</p>
                ) : (
                    <div className="table-wrapper">
                        <table>
                            <thead>
                                <tr>
                                    <th>Title</th>
                                    <th>Category</th>
                                    <th>Type</th>
                                    <th>Amount</th>
                                    <th>Date</th>
                                    <th>Action</th>
                                </tr>
                            </thead>

                            <tbody>
                                {transactions.map((item) => (
                                    <tr key={item._id}>
                                        <td>{item.title}</td>
                                        <td>{item.category}</td>
                                        <td>
                                            <span className={item.type === "Income" ? "income-text" : "expense-text"}>
                                                {item.type}
                                            </span>
                                        </td>
                                        <td>₹{item.amount.toLocaleString("en-IN")}</td>
                                        <td>{new Date(item.date).toLocaleDateString("en-IN")}</td>
                                        <td>
                                            <button className="delete-btn" onClick={() => handleDelete(item._id)}>
                                                <Trash2 size={17} />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
}

export default Dashboard;
