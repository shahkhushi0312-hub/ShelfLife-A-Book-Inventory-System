
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../../styles/Auth.css";

function Register() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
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

        if (formData.password.length < 6) {
            setError("Password must contain at least 6 characters.");
            return;
        }

        setLoading(true);

        try {
            const response = await fetch(
                "http://localhost:5000/api/auth/register",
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
                throw new Error(data.message || "Registration failed");
            }

            alert("Account created successfully! Please login.");
            navigate("/login");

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
                            Every Reader
                            <br />
                            Has a Story.
                        </h1>

                        <p>
                            Discover new worlds, explore endless stories,
                            and make every page count with ShelfLife.
                        </p>
                    </div>

                    <div className="auth-quote">
                        "Today a reader, tomorrow a leader."
                    </div>

                </div>

                {/* Registration Form */}
                <div className="auth-form-panel">

                    <Link to="/home" className="auth-back">
                        ← Back to Home
                    </Link>

                    <h2 className="auth-heading">
                        Create Account
                    </h2>

                    <p className="auth-subheading">
                        Join ShelfLife and start your reading journey.
                    </p>

                    {error && (
                        <div className="auth-error">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit}>

                        <div className="auth-field">
                            <label className="auth-label">
                                Full Name
                            </label>

                            <input
                                type="text"
                                name="name"
                                className="auth-input"
                                placeholder="Enter your full name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                            />
                        </div>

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
                                Phone Number
                            </label>

                            <input
                                type="tel"
                                name="phone"
                                className="auth-input"
                                placeholder="Enter your phone number"
                                value={formData.phone}
                                onChange={handleChange}
                                pattern="[0-9]{10}"
                                maxLength="10"
                                title="Enter a valid 10-digit phone number"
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
                                placeholder="Create a password"
                                value={formData.password}
                                onChange={handleChange}
                                minLength="6"
                                required
                            />
                        </div>

                        <button
                            type="submit"
                            className="auth-button"
                            disabled={loading}
                        >
                            {loading ? "Creating Account..." : "Create Account"}
                        </button>

                    </form>

                    <p className="auth-switch">
                        Already have an account?{" "}
                        <Link to="/login">Login here</Link>
                    </p>

                </div>

            </div>

        </div>
    );
}

export default Register;
