
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTransactions } from "../context/TransactionContext";

function AddTransaction() {
    const navigate = useNavigate();
    const { addNewTransaction } = useTransactions();

    const [form, setForm] = useState({
        title: "",
        amount: "",
        type: "Expense",
        category: "",
        date: new Date().toISOString().split("T")[0],
        note: ""
    });

    const [saving, setSaving] = useState(false);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (Number(form.amount) <= 0) {
            alert("Amount must be greater than zero");
            return;
        }

        try {
            setSaving(true);
            await addNewTransaction({
                ...form,
                amount: Number(form.amount)
            });

            alert("Transaction added successfully!");
            navigate("/dashboard");
        } catch (error) {
            alert(error.response?.data?.message || "Unable to add transaction");
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="page">
            <div className="form-container">
                <h1>Add Transaction</h1>
                <p className="subtitle">Enter your income or expense details</p>

                <form onSubmit={handleSubmit}>
                    <label>Transaction Title</label>
                    <input
                        name="title"
                        value={form.title}
                        onChange={handleChange}
                        placeholder="Enter title"
                        required
                    />

                    <label>Amount (₹)</label>
                    <input
                        type="number"
                        name="amount"
                        value={form.amount}
                        onChange={handleChange}
                        placeholder="Enter amount"
                        min="0.01"
                        step="0.01"
                        required
                    />

                    <label>Transaction Type</label>
                    <select name="type" value={form.type} onChange={handleChange}>
                        <option value="Income">Income</option>
                        <option value="Expense">Expense</option>
                    </select>

                    <label>Category</label>
                    <select name="category" value={form.category} onChange={handleChange} required>
                        <option value="">Select Category</option>
                        <option value="Salary">Salary</option>
                        <option value="Food">Food</option>
                        <option value="Shopping">Shopping</option>
                        <option value="Travel">Travel</option>
                        <option value="Education">Education</option>
                        <option value="Bills">Bills</option>
                        <option value="Health">Health</option>
                        <option value="Other">Other</option>
                    </select>

                    <label>Date</label>
                    <input
                        type="date"
                        name="date"
                        value={form.date}
                        onChange={handleChange}
                        required
                    />

                    <label>Note</label>
                    <textarea
                        name="note"
                        value={form.note}
                        onChange={handleChange}
                        placeholder="Write a note (optional)"
                    />

                    <button className="primary-btn" type="submit" disabled={saving}>
                        {saving ? "Saving..." : "Save Transaction"}
                    </button>
                </form>
            </div>
        </div>
    );
}

export default AddTransaction;
