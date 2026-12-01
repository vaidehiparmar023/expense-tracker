
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";

import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import AddTransaction from "./pages/AddTransaction";
import About from "./pages/About";

import { TransactionProvider } from "./context/TransactionContext";

function App() {
    return (
        <TransactionProvider>
            <BrowserRouter>
                <Navbar />

                <div className="app-layout">
                    <Sidebar />

                    <main className="main-content">
                        <Routes>
                            <Route path="/" element={<Home />} />
                            <Route path="/dashboard" element={<Dashboard />} />
                            <Route path="/add" element={<AddTransaction />} />
                            <Route path="/about" element={<About />} />
                        </Routes>
                    </main>
                </div>
            </BrowserRouter>
        </TransactionProvider>
    );
}

export default App;
