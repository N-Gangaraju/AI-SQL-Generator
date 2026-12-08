import React from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";

import {
    FaBolt,
    FaDatabase,
    FaHistory,
    FaCog,
    FaSignOutAlt,
    FaUserCircle,
    FaTerminal
} from "react-icons/fa";

function DashboardLayout() {

    const navigate = useNavigate();

    const user = JSON.parse(localStorage.getItem("user") || "{}");

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/login", { replace: true });
    };

    return (
        <div className="dashboard-page">

            <aside className="dashboard-sidebar">

                <div className="dashboard-brand">
                    <div className="dashboard-brand-icon">
                        <FaBolt />
                    </div>
                    <span>AI SQL <strong>Generator</strong></span>
                </div>

                <div className="sidebar-section">

                    <p className="sidebar-heading">WORKSPACE</p>

                    <NavLink to="/dashboard" end className="sidebar-link">
                        <FaTerminal />
                        <span>SQL Generator</span>
                    </NavLink>

                    <NavLink to="/history" className="sidebar-link">
                        <FaHistory />
                        <span>Query History</span>
                    </NavLink>

                    <NavLink to="/schema" className="sidebar-link">
                        <FaDatabase />
                        <span>Database Schema</span>
                    </NavLink>

                </div>

                <div className="sidebar-section">

                    <p className="sidebar-heading">PREFERENCES</p>

                    <div className="sidebar-link">
                        <FaCog />
                        <span>Settings</span>
                    </div>

                </div>

                <div className="sidebar-bottom">

                    <div className="sidebar-user">

                        <FaUserCircle className="user-avatar" />

                        <div>
                            <strong>{user.name || "User"}</strong>
                            <span>{user.email || "Welcome"}</span>
                        </div>

                    </div>

                    <button className="logout-btn" onClick={handleLogout}>
                        <FaSignOutAlt />
                        Logout
                    </button>

                </div>

            </aside>

            <Outlet />

        </div>
    );
}

export default DashboardLayout;