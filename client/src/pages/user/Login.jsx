
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../../styles/Auth.css";

function Login() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            const response = await fetch(
                "http://localhost:5000/api/auth/login",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(formData)
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Login failed");
            }

            localStorage.setItem("shelflifeToken", data.token);

            localStorage.setItem(
                "shelflifeUser",
                JSON.stringify(data.user)
            );

            // Redirect according to user role
            if (data.user.role === "admin") {
                alert("Welcome back, Admin!");

                navigate("/admin/dashboard");
            } else {
                alert("Welcome back to ShelfLife!");

                navigate("/home");
            }

        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-page">

            <div className="auth-container">

                {/* Image Section */}
                <div className="auth-image-panel">

                    <Link to="/home" className="auth-logo">
                        ShelfLife<span>.</span>
                    </Link>

                    <div className="auth-image-content">

                        <h1>
                            Your Next
                            <br />
                            Chapter Awaits.
                        </h1>

                        <p>
                            Welcome back! Continue exploring stories,
                            discovering knowledge, and finding books
                            that inspire you.
                        </p>

                    </div>

                    <div className="auth-quote">
                        "A room without books is like a body without a soul."
                    </div>

                </div>

                {/* Login Form */}
                <div className="auth-form-panel">

                    <Link to="/home" className="auth-back">
                        ← Back to Home
                    </Link>

                    <h2 className="auth-heading">
                        Welcome Back!
                    </h2>

                    <p className="auth-subheading">
                        Login to continue your ShelfLife journey.
                    </p>

                    {error && (
                        <div className="auth-error">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit}>

                        <div className="auth-field">
                            <label className="auth-label">
                                Email Address
                            </label>

                            <input
                                type="email"
                                name="email"
                                className="auth-input"
                                placeholder="Enter your email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="auth-field">
                            <label className="auth-label">
                                Password
                            </label>

                            <input
                                type="password"
                                name="password"
                                className="auth-input"
                                placeholder="Enter your password"
                                value={formData.password}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <button
                            type="submit"
                            className="auth-button"
                            disabled={loading}
                        >
                            {loading ? "Logging in..." : "Login to ShelfLife"}
                        </button>

                    </form>

                    <p className="auth-switch">
                        Don't have an account?{" "}
                        <Link to="/register">Create Account</Link>
                    </p>

                </div>

            </div>

        </div>
    );
}

export default Login;
