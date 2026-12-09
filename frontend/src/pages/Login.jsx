import React, { useState } from "react";
import{useNavigate,Link} from "react-router-dom";
import { FaBolt, FaEnvelope, FaLock, FaEye, FaEyeSlash, FaGoogle, FaGithub } from "react-icons/fa";
import API from "../services/api";

function Login() {
    const navigate = useNavigate();
    
    const [showPassword, setShowPassword] = useState(false);

    const [formData, setFormData] = useState({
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
        const response = await API.post("/api/auth/login", formData);

        const userData = response.data;

        // Store JWT token
        localStorage.setItem("token", userData.token);

        // Store user details
        localStorage.setItem("user", JSON.stringify({
            id: userData.id,
            name: userData.name,
            email: userData.email
        }));

       alert("Login successful!");

        navigate("/dashboard");

    } catch (error) {

        console.error("Login Error:", error);

        if (error.response) {
            alert(error.response.data.message || "Invalid email or password!");
        } else {
            alert("Unable to connect to the server.");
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
                            Welcome
                            <br />
                            Back!
                        </h1>

                        <p>
                            Your intelligent SQL workspace is waiting.
                            Sign in and turn your ideas into powerful
                            database queries.
                        </p>

                        <div className="feature-list">

                            <div className="feature-item">
                                <span>✓</span>
                                Generate SQL with natural language
                            </div>

                            <div className="feature-item">
                                <span>✓</span>
                                Explore complex database queries
                            </div>

                            <div className="feature-item">
                                <span>✓</span>
                                Work smarter with AI assistance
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
                                <strong>Your SQL journey continues.</strong>
                                <p>Powered by AI technology</p>
                            </div>
                        </div>
                    </div>

                </div>


                {/* RIGHT PANEL */}

                <div className="register-right">

                    <div className="register-form-container">

                        <div className="form-heading">

                            <h2>Welcome Back!</h2>

                            <p>
                                Don't have an account?
                                <Link to="/register"> Sign up</Link>
                            </p>

                        </div>


                        <form onSubmit={handleSubmit}>

                            <div className="form-group">

                                <label>Email address</label>

                                <div className="login-input">
                                    <FaEnvelope />

                                    <input
                                        type="email"
                                        name="email"
                                        placeholder="Enter your email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                            </div>


                            <div className="form-group">

                                <label>Password</label>

                                <div className="login-input">

                                    <FaLock />

                                    <input
                                        type={showPassword ? "text" : "password"}
                                        name="password"
                                        placeholder="Enter your password"
                                        value={formData.password}
                                        onChange={handleChange}
                                        required
                                    />

                                    <span
                                        className="eye-icon"
                                        onClick={() => setShowPassword(!showPassword)}
                                    >
                                        {showPassword ? <FaEye /> : <FaEyeSlash />}
                                    </span>

                                </div>

                            </div>


                            <div className="login-options">

                                <label>
                                    <input type="checkbox" />
                                    Remember me
                                </label>

                                <a href="#">Forgot password?</a>

                            </div>


                            <button type="submit" className="create-account-btn">
                                Sign In
                            </button>

                        </form>


                        <div className="divider">
                            <span></span>
                            <p>Or continue with</p>
                            <span></span>
                        </div>


                        <div className="social-login">

                            <button type="button">
                                <FaGoogle />
                                Continue with Google
                            </button>

                            <button type="button">
                                <FaGithub />
                                Continue with GitHub
                            </button>

                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default Login;