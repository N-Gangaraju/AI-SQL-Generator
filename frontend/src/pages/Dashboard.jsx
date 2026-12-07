import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
    FaBolt,
    FaDatabase,
    FaCode,
    FaHistory,
    FaCog,
    FaSignOutAlt,
    FaUserCircle,
    FaCopy,
    FaMagic,
    FaTerminal,
    FaMoon
} from "react-icons/fa";

function Dashboard() {

    const navigate = useNavigate();

    const user = JSON.parse(localStorage.getItem("user") || "{}");

    const [question, setQuestion] = useState("");
    const [mode, setMode] = useState("DATABASE");

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/login");
    };

    const handleGenerate = () => {
        if (!question.trim()) {
            alert("Please enter your question first!");
            return;
        }

        alert("SQL generation API integration is our next step!");
    };

    const handleCopy = () => {
        navigator.clipboard.writeText("-- Your generated SQL will appear here.");
        alert("Copied!");
    };

    return (
        <div className="dashboard-page">

            {/* SIDEBAR */}

            <aside className="dashboard-sidebar">

                <div className="dashboard-brand">
                    <div className="dashboard-brand-icon">
                        <FaBolt />
                    </div>
                    <span>AI SQL <strong>Generator</strong></span>
                </div>

                <div className="sidebar-section">
                    <p className="sidebar-heading">WORKSPACE</p>

                    <div className="sidebar-link active">
                        <FaTerminal />
                        <span>SQL Generator</span>
                    </div>

                    <div className="sidebar-link">
                        <FaHistory />
                        <span>Query History</span>
                    </div>

                    <div className="sidebar-link">
                        <FaDatabase />
                        <span>Database Schema</span>
                    </div>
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


            {/* MAIN CONTENT */}

            <main className="dashboard-main">

                {/* TOPBAR */}

                <header className="dashboard-topbar">

                    <div>
                        <span className="breadcrumb">Workspace / </span>
                        <strong>SQL Generator</strong>
                    </div>

                    <div className="topbar-right">
                        <span className="status-badge">
                            <span className="status-dot"></span>
                            AI Engine Ready
                        </span>

                        <FaMoon className="topbar-icon" />
                    </div>

                </header>


                {/* CONTENT */}

                <div className="dashboard-content">

                    <div className="welcome-section">

                        <div>
                            <p className="welcome-label">YOUR AI WORKSPACE</p>

                            <h1>
                                Welcome back, {user.name || "Developer"}!
                            </h1>

                            <p className="welcome-description">
                                Turn your natural language questions into powerful SQL queries.
                                Let AI handle the complexity.
                            </p>
                        </div>

                        <div className="welcome-icon">
                            <FaMagic />
                        </div>

                    </div>


                    {/* GENERATOR CARD */}

                    <section className="generator-card">

                        <div className="card-heading">

                            <div className="heading-icon">
                                <FaMagic />
                            </div>

                            <div>
                                <h2>Generate SQL Query</h2>
                                <p>Describe what you want to retrieve from your database.</p>
                            </div>

                        </div>


                        {/* MODE SELECTION */}

                        <div className="mode-section">

                            <label>Select Generation Mode</label>

                            <div className="mode-options">

                                <button
                                    className={`mode-card ${mode === "DATABASE" ? "selected" : ""}`}
                                    onClick={() => setMode("DATABASE")}
                                >
                                    <FaDatabase />

                                    <div>
                                        <strong>Database Schema</strong>
                                        <span>Generate using actual database tables</span>
                                    </div>

                                </button>


                                <button
                                    className={`mode-card ${mode === "GENERAL" ? "selected" : ""}`}
                                    onClick={() => setMode("GENERAL")}
                                >
                                    <FaCode />

                                    <div>
                                        <strong>General SQL</strong>
                                        <span>Generate queries for hypothetical tables</span>
                                    </div>

                                </button>

                            </div>

                        </div>


                        {/* QUESTION INPUT */}

                        <div className="question-section">

                            <label>Describe your SQL requirement</label>

                            <textarea
                                value={question}
                                onChange={(e) => setQuestion(e.target.value)}
                                placeholder="Example: Find the top 5 customers who placed the highest number of orders..."
                                rows="5"
                            />

                            <div className="input-footer">
                                <span>Be specific for better results.</span>

                                <span>{question.length} characters</span>
                            </div>

                        </div>


                        <button
                            className="generate-btn"
                            onClick={handleGenerate}
                        >
                            <FaMagic />
                            Generate SQL
                        </button>

                    </section>


                    {/* SQL OUTPUT */}

                    <section className="output-card">

                        <div className="output-heading">

                            <div>
                                <h2>
                                    <FaTerminal />
                                    Generated SQL
                                </h2>

                                <p>Your generated query will appear here.</p>
                            </div>

                            <button
                                className="copy-btn"
                                onClick={handleCopy}
                            >
                                <FaCopy />
                                Copy
                            </button>

                        </div>


                        <div className="sql-editor">

                            <div className="editor-topbar">
                                <span>SQL</span>
                                <span>QUERY OUTPUT</span>
                            </div>

                            <pre>
                                <code>
                                    -- Your SQL query will appear here{"\n"}
                                    -- Enter your requirement above{"\n"}
                                    -- Click Generate SQL to get started.
                                </code>
                            </pre>

                        </div>

                    </section>


                    <footer className="dashboard-footer">
                        <span>AI SQL Generator</span>
                        <span>Powered by Spring Boot & Ollama</span>
                    </footer>

                </div>

            </main>

        </div>
    );
}

export default Dashboard;