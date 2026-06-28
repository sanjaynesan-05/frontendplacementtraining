import { Link } from "react-router-dom";

function Sidebar() {
    return (
        <aside className="sidebar">
            <div className="sidebar-brand">
                <p className="sidebar-kicker">Student portal</p>
                <h2>Dashboard</h2>
            </div>

            <nav className="sidebar-nav" aria-label="Student pages">
                <Link to="/home" className="sidebar-link">Home</Link>
                <Link to="/add" className="sidebar-link">Add Student</Link>
                <Link to="/show" className="sidebar-link">Show Student</Link>
                <Link to="/update" className="sidebar-link">Update Student</Link>
                <Link to="/delete" className="sidebar-link">Delete Student</Link>
            </nav>
        </aside>
    );
}

export default Sidebar;