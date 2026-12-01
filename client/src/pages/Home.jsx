
import { Link } from "react-router-dom";
import { Wallet, TrendingUp, ShieldCheck } from "lucide-react";

function Home() {
    return (
        <div className="home-page">
            <section className="hero">
                <h1>Manage Your Money Smartly</h1>
                <p>Track your income and expenses in one simple place.</p>
                <Link to="/dashboard" className="primary-btn">
                    Get Started
                </Link>
            </section>

            <section className="features">
                <div className="feature-card">
                    <Wallet size={35} />
                    <h3>Easy Tracking</h3>
                    <p>Manage all your transactions easily.</p>
                </div>

                <div className="feature-card">
                    <TrendingUp size={35} />
                    <h3>Financial Overview</h3>
                    <p>Understand your income and expenses.</p>
                </div>

                <div className="feature-card">
                    <ShieldCheck size={35} />
                    <h3>Secure Storage</h3>
                    <p>Store your transaction data in MongoDB.</p>
                </div>
            </section>
        </div>
    );
}

export default Home;
