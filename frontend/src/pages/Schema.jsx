import React, { useEffect, useState } from "react";
import API from "../services/api";

function parseSchema(schemaText) {

    const tables = [];
    let currentTable = null;

    const lines = schemaText.split("\n");

    lines.forEach((line) => {

        line = line.trim();

        if (line.startsWith("Table:")) {

            currentTable = {
                name: line.replace("Table:", "").trim(),
                columns: [],
                primaryKey: "",
                foreignKeys: []
            };

            tables.push(currentTable);

        } else if (currentTable && line.startsWith("-")) {

            const columnText = line.substring(1).trim();
            const parts = columnText.split(/\s+/);

            currentTable.columns.push({
                name: parts[0],
                type: parts.slice(1).join(" ")
            });

        } else if (currentTable && line.startsWith("PRIMARY KEY:")) {

            currentTable.primaryKey =
                line.replace("PRIMARY KEY:", "").trim();

        } else if (currentTable && line.startsWith("FOREIGN KEY:")) {

            currentTable.foreignKeys.push(
                line.replace("FOREIGN KEY:", "").trim()
            );

        }

    });

    return tables;
}

function Schema() {

    const [schema, setSchema] = useState("");
    const [tables, setTables] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [search, setSearch] = useState("");

    const fetchSchema = async () => {

        try {

            setLoading(true);
            setError("");

            const response = await API.get("/api/sql/schema");

            setSchema(response.data);

            setTables(parseSchema(response.data));

        } catch (error) {

            console.error("Schema Fetch Error:", error);

            setError(
                error.response?.data?.message ||
                "Unable to retrieve database schema."
            );

        } finally {

            setLoading(false);

        }
    };

    useEffect(() => {
        fetchSchema();
    }, []);

    const filteredTables = tables.filter((table) => {

        const tableMatch = table.name.toLowerCase()
            .includes(search.toLowerCase());

        const columnMatch = table.columns.some((column) =>
            column.name.toLowerCase().includes(search.toLowerCase())
        );

        return tableMatch || columnMatch;

    });

    const totalColumns = tables.reduce(
        (total, table) => total + table.columns.length, 0
    );

    return (

        <main className="dashboard-main schema-page">

            <div className="schema-header">

                <div>
                    <h2>Database Schema</h2>
                    <p>Explore your connected database structure.</p>
                </div>

                <button
                    className="schema-refresh-btn"
                    onClick={fetchSchema}
                    disabled={loading}
                >
                    ↻ Refresh Schema
                </button>

            </div>

            {!loading && !error && (

                <div className="schema-stats">

                    <div className="schema-stat-card">
                        <span>Total Tables</span>
                        <h3>{tables.length}</h3>
                    </div>

                    <div className="schema-stat-card">
                        <span>Total Columns</span>
                        <h3>{totalColumns}</h3>
                    </div>

                </div>

            )}

            <div className="schema-search">

                <input
                    type="text"
                    placeholder="Search tables or columns..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

            </div>

            {loading && (
                <p className="schema-message">
                    Loading database schema...
                </p>
            )}

            {error && (
                <p className="schema-error">{error}</p>
            )}

            {!loading && !error && filteredTables.length === 0 && (

                <p className="schema-message">
                    No matching tables or columns found.
                </p>

            )}

            {!loading && !error && (

                <div className="schema-tables">

                    {filteredTables.map((table) => (

                        <div className="schema-table-card" key={table.name}>

                            <div className="schema-table-header">

                                <h3>▤ {table.name}</h3>

                                <span>
                                    {table.columns.length} Columns
                                </span>

                            </div>

                            <div className="schema-table-body">

                                <table>

                                    <thead>
                                        <tr>
                                            <th>Column Name</th>
                                            <th>Data Type</th>
                                            <th>Key</th>
                                        </tr>
                                    </thead>

                                    <tbody>

                                        {table.columns
                                            .filter((column) =>
                                                table.name.toLowerCase().includes(search.toLowerCase()) ||
                                                column.name.toLowerCase().includes(search.toLowerCase())
                                            )
                                            .map((column) => {

                                                const isPrimary =
                                                    table.primaryKey === column.name;

                                                const isForeign =
                                                    table.foreignKeys.some((key) =>
                                                        key.startsWith(column.name + " ")
                                                    );

                                                return (

                                                    <tr key={column.name}>

                                                        <td>{column.name}</td>

                                                        <td>
                                                            <span className="schema-type">
                                                                {column.type}
                                                            </span>
                                                        </td>

                                                        <td>

                                                            {isPrimary && (
                                                                <span className="key-badge primary">
                                                                    PRIMARY
                                                                </span>
                                                            )}

                                                            {isForeign && (
                                                                <span className="key-badge foreign">
                                                                    FOREIGN
                                                                </span>
                                                            )}

                                                            {!isPrimary && !isForeign && "- "}

                                                        </td>

                                                    </tr>

                                                );

                                            })}

                                    </tbody>

                                </table>

                            </div>

                            {table.foreignKeys.length > 0 && (

                                <div className="schema-relations">

                                    <strong>Relationships</strong>

                                    {table.foreignKeys.map((key, index) => (
                                        <p key={index}>{key}</p>
                                    ))}

                                </div>

                            )}

                        </div>

                    ))}

                </div>

            )}

        </main>

    );

}

export default Schema;