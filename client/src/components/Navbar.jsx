
import { Link } from "react-router-dom";
import { Wallet } from "lucide-react";

function Navbar() {
    return (
        <nav className="navbar">
            <Link to="/" className="logo">
                <Wallet size={25} /> Expense Tracker
            </Link>

            <div className="nav-links">
                <Link to="/">Home</Link>
                <Link to="/dashboard">Dashboard</Link>
                <Link to="/add">Add Transaction</Link>
                <Link to="/about">About</Link>
            </div>
        </nav>
    );
}

export default Navbar;
