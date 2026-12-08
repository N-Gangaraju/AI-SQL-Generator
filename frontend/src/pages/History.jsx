import React, { useEffect, useState } from "react";
import API from "../services/api";
import { FaCopy, FaCheck, FaHistory } from "react-icons/fa";

function History() {

    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [copiedId, setCopiedId] = useState(null);

    useEffect(() => {
        fetchHistory();
    }, []);

    const fetchHistory = async () => {
        try {
            setLoading(true);

            const response = await API.get("/api/history");

            setHistory(response.data);

        } catch (error) {
            console.error("History Fetch Error:", error);
            setError("Unable to load query history.");

        } finally {
            setLoading(false);
        }
    };

    const handleCopy = async (sql, id) => {
        try {
            await navigator.clipboard.writeText(sql);

            setCopiedId(id);

            setTimeout(() => {
                setCopiedId(null);
            }, 2000);

        } catch (error) {
            console.error("Copy failed:", error);
        }
    };

    return (

        <main className="dashboard-main history-page">

            <div className="history-header">

                <div>
                    <h2>Query History</h2>
                    <p>Access and manage your previously generated SQL queries.</p>
                </div>

                <div className="history-count">
                    <FaHistory />
                    <span>{history.length} Queries</span>
                </div>

            </div>

            <div className="history-content">

                {loading && (
                    <p className="history-message">
                        Loading your queries...
                    </p>
                )}

                {error && (
                    <p className="history-error">{error}</p>
                )}

                {!loading && !error && history.length === 0 && (

                    <div className="history-empty">
                        <FaHistory />
                        <h3>No Query History Yet</h3>
                        <p>Your generated SQL queries will appear here.</p>
                    </div>

                )}

                {!loading && !error && history.length > 0 && (

                    <div className="history-list">

                        {history.map((item) => (

                            <div className="history-card" key={item.id}>

                                <div className="history-card-header">

                                    <h3>{item.question}</h3>

                                    <span className={`mode-badge ${item.schemaMode?.toLowerCase()}`}>
                                        {item.schemaMode}
                                    </span>

                                </div>

                                <div className="sql-header">

                                    <span>GENERATED SQL</span>

                                    <button
                                        onClick={() => handleCopy(
                                            item.generatedSql,
                                            item.id
                                        )}
                                    >
                                        {copiedId === item.id
                                            ? <><FaCheck /> Copied</>
                                            : <><FaCopy /> Copy SQL</>
                                        }
                                    </button>

                                </div>

                                <pre className="history-sql">
                                    <code>{item.generatedSql}</code>
                                </pre>

                                <div className="history-card-footer">

                                    <span>
                                        {item.createdAt
                                            ? new Date(item.createdAt).toLocaleString()
                                            : "Date unavailable"}
                                    </span>

                                    <span>Query ID: #{item.id}</span>

                                </div>

                            </div>

                        ))}

                    </div>

                )}

            </div>

        </main>
    );
}

export default History;