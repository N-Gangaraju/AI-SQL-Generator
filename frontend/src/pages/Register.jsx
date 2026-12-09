import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { FaBolt, FaCheck, FaGoogle, FaGithub, FaFacebookF } from "react-icons/fa";
import "../App.css";
import API from "../services/api";

function Register() {

    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: ""
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

   const handleSubmit = async (e) => {
    e.preventDefault();

    try {
        const response = await API.post("/api/auth/register", formData);

        
        alert("Registration successful!");

        console.log("Registered User:", response.data);

        navigate("/login");
        

    } catch (error) {

        console.error("Registration Error:", error);

        if (error.response) {
            alert(error.response.data.message || "Registration failed!");
        } else {
            alert("Unable to connect to the server. Please try again.");
        }
    }
  };

    return (

        <div className="register-page">

            <div className="register-wrapper">

                {/* LEFT PANEL */}

                <div className="register-left">

                    <div className="brand">

                        <div className="brand-icon">
                            <FaBolt />
                        </div>

                        <span>AI SQL Generator</span>

                    </div>


                    <div className="left-main-content">

                        <h1>
                            Start your AI
                            <br />
                            journey today.
                        </h1>

                        <p>
                            Transform natural language into powerful SQL
                            queries. Let AI simplify your database work.
                        </p>


                        <div className="feature-list">

                            <div className="feature-item">
                                <span><FaCheck /></span>
                                AI-powered SQL generation
                            </div>

                            <div className="feature-item">
                                <span><FaCheck /></span>
                                Generate complex SQL queries
                            </div>

                            <div className="feature-item">
                                <span><FaCheck /></span>
                                Database-aware generation
                            </div>

                            <div className="feature-item">
                                <span><FaCheck /></span>
                                Natural language to SQL
                            </div>

                        </div>

                    </div>


                    <div className="left-bottom">

                        <div className="bottom-line"></div>

                        <div className="bottom-message">
                            <div className="bottom-icon">
                                <FaBolt />
                            </div>

                            <div>
                                <strong>Smarter SQL. Less Effort.</strong>
                                <p>Powered by AI technology</p>
                            </div>
                        </div>

                    </div>

                </div>


                {/* RIGHT PANEL */}

                <div className="register-right">

                    <div className="register-form-container">


                        {/* HEADING */}

                        <div className="form-heading">

                            <h2>Create an account</h2>

                            <p>
                                Already have an account?
                                <Link to="/login"> Login</Link>
                            </p>

                        </div>


                        {/* REGISTRATION FORM */}

                        <form onSubmit={handleSubmit}>

                            <div className="form-group">

                                <label>Full Name</label>

                                <input
                                    type="text"
                                    name="name"
                                    placeholder="John Doe"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                />

                            </div>


                            <div className="form-group">

                                <label>Email address</label>

                                <input
                                    type="email"
                                    name="email"
                                    placeholder="john@example.com"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                />

                            </div>


                            <div className="form-group">

                                <label>Password</label>

                                <input
                                    type="password"
                                    name="password"
                                    placeholder="8+ characters"
                                    value={formData.password}
                                    onChange={handleChange}
                                    minLength="8"
                                    required
                                />

                            </div>


                            <button
                                type="submit"
                                className="create-account-btn"
                            >
                                Create Account
                            </button>

                        </form>


                     





                    </div>

                </div>

            </div>

        </div>

    );
}

export default Register;