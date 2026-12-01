
import { Wallet, Database, Code, BarChart3 } from "lucide-react";

function About() {
    return (
        <div className="page">
            <div className="about-container">
                <h1>About Expense Tracker</h1>

                <p>
                    Expense Tracker is a web application designed to help users
                    manage their daily income and expenses efficiently.
                </p>

                <h2>Project Features</h2>

                <div className="about-grid">
                    <div className="feature-card">
                        <Wallet />
                        <h3>Transaction Management</h3>
                        <p>Add and delete income and expense records.</p>
                    </div>

                    <div className="feature-card">
                        <BarChart3 />
                        <h3>Financial Dashboard</h3>
                        <p>View total income, expenses and balance.</p>
                    </div>

                    <div className="feature-card">
                        <Database />
                        <h3>Database</h3>
                        <p>MongoDB stores transaction information.</p>
                    </div>

                    <div className="feature-card">
                        <Code />
                        <h3>Technology</h3>
                        <p>React, Node.js, Express.js and MongoDB.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default About;
