import React, { useState } from "react";
import API from "../services/api";
import CodeMirror from "@uiw/react-codemirror";
import { sql } from "@codemirror/lang-sql";
import { oneDark } from "@codemirror/theme-one-dark";
import { format } from "sql-formatter";

import {
    FaCode,
    FaCopy,
    FaMagic,
    FaTerminal,
    FaMoon,
    FaDatabase
} from "react-icons/fa";

function Dashboard() {

    

    const user = JSON.parse(localStorage.getItem("user") || "{}");

    const [question, setQuestion] = useState("");
    const [mode, setMode] = useState("DATABASE");

    const [generatedSql, setGeneratedSql] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

   const handleFormat = () => {
        if (!generatedSql) return;

        try {
            const formattedSql = format(generatedSql, {
                language: "sql"
            });

            setGeneratedSql(formattedSql);
        } catch (error) {
            console.error("SQL Formatting Error:", error);
            setError("Unable to format this SQL query.");
        }
    };

   const handleGenerate = async () => {

    if (!question.trim()) {
        alert("Please enter your question first!");
        return;
    }

    try {
        setLoading(true);
        setError("");
        setGeneratedSql("");

        const response = await API.post("/api/sql/generate", {
            question: question,
            schemaMode: mode
        });

        setGeneratedSql(response.data.sql);

    } catch (error) {

        console.error("SQL Generation Error:", error);

        setError(
            error.response?.data?.message ||
            "Unable to generate SQL. Please try again."
        );

    } finally {
        setLoading(false);
    }
};

    const handleCopy = async () => {

    if (!generatedSql) {
        alert("No SQL query available to copy!");
        return;
    }

    await navigator.clipboard.writeText(generatedSql);

    alert("SQL copied successfully!");
};

    return (

        
        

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
                            disabled={loading}
                        >
                            <FaMagic />
                            {loading ? "Generating..." : "Generate SQL"}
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
                                className="format-btn"
                                onClick={handleFormat}
                                disabled={!generatedSql || loading}
                            >
                                <FaMagic />
                                Format SQL
                            </button>

                            <button
                                className="copy-btn"
                                onClick={handleCopy}
                                disabled={!generatedSql || loading}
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

                            <CodeMirror
                                value={
                                    loading
                                        ? "Generating SQL... Please wait."
                                        : error
                                            ? error
                                            : generatedSql || "-- Your SQL query will appear here\n-- Enter your requirement above\n-- Click Generate SQL to get started."
                                }
                                height="300px"
                                extensions={[sql()]}
                                theme={oneDark}
                                readOnly={true}
                                basicSetup={{
                                    lineNumbers: true,
                                    foldGutter: true,
                                    highlightActiveLine: true,
                                    autocompletion: true
                                }}
                            />

                        </div>

                    </section>


                    <footer className="dashboard-footer">
                        <span>AI SQL Generator</span>
                        <span>Powered by Spring Boot & Ollama</span>
                    </footer>

                </div>

            </main>

        
    );
}

export default Dashboard;