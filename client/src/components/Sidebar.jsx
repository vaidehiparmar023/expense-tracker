
import { NavLink } from "react-router-dom";
import { Home, LayoutDashboard, PlusCircle, Info } from "lucide-react";

function Sidebar() {
    return (
        <aside className="sidebar">
            <NavLink to="/"><Home size={19} /> Home</NavLink>
            <NavLink to="/dashboard"><LayoutDashboard size={19} /> Dashboard</NavLink>
            <NavLink to="/add"><PlusCircle size={19} /> Add Transaction</NavLink>
            <NavLink to="/about"><Info size={19} /> About</NavLink>
        </aside>
    );
}

export default Sidebar;
