import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "../../styles/AdminSettings.css";

function AdminSettings() {
    const navigate = useNavigate();

    const [admin, setAdmin] = useState({
        name: "",
        email: "",
        phone: ""
    });

    const [loading, setLoading] = useState(true);

    const [passwordData, setPasswordData] = useState({
        currentPassword: "",
        newPassword: "",
        confirmPassword: ""
    });

    const [passwordLoading, setPasswordLoading] = useState(false);

    useEffect(() => {
        const fetchAdminProfile = async () => {
            try {
                const token = localStorage.getItem("shelflifeToken");

                const response = await fetch(
                    "http://localhost:5000/api/auth/me",
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(data.message || "Failed to load profile");
                }

                setAdmin({
                    name: data.user?.name || data.name || "",
                    email: data.user?.email || data.email || "",
                    phone: data.user?.phone || data.phone || ""
                });

            } catch (error) {
                alert(error.message);
            } finally {
                setLoading(false);
            }
        };

        fetchAdminProfile();
    }, []);

    const handlePasswordChange = (e) => {
        setPasswordData({
            ...passwordData,
            [e.target.name]: e.target.value
        });
    };

    const handleChangePassword = async (e) => {
        e.preventDefault();

        if (passwordData.newPassword !== passwordData.confirmPassword) {
            alert("New passwords do not match!");
            return;
        }

        try {
            setPasswordLoading(true);

            const token = localStorage.getItem("shelflifeToken");

            const response = await fetch(
                "http://localhost:5000/api/auth/change-password",
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`
                    },
                    body: JSON.stringify({
                        currentPassword: passwordData.currentPassword,
                        newPassword: passwordData.newPassword
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Password change failed");
            }

            alert("Password changed successfully! Please login again.");

            localStorage.removeItem("shelflifeToken");
            localStorage.removeItem("shelflifeUser");

            navigate("/login");

        } catch (error) {
            alert(error.message);
        } finally {
            setPasswordLoading(false);
        }
    };

    const handleLogout = () => {
        localStorage.removeItem("shelflifeToken");
        localStorage.removeItem("shelflifeUser");

        alert("Logged out successfully!");
        navigate("/login");
    };

    if (loading) {
        return (
            <div className="settings-loading">
                <h2>Loading Settings...</h2>
            </div>
        );
    }

    return (
        <div className="admin-settings-page">

            {/* SIDEBAR */}
            <aside className="settings-sidebar">

                <h2 className="settings-brand">ShelfLife</h2>

                <p className="settings-sidebar-subtitle">
                    ADMIN PANEL
                </p>

                <p className="settings-nav-heading">
                    Management
                </p>

                <nav className="settings-nav">
                    <Link to="/admin/dashboard">Dashboard</Link>
                    <Link to="/admin/books">Manage Books</Link>
                    <Link to="/admin/categories">Categories</Link>
                    <Link to="/admin/orders">Orders</Link>
                    <Link to="/admin/customers">Customers</Link>
                    <Link to="/admin/inventory">Inventory</Link>
                    <Link to="/admin/reports">Reports</Link>
                    <Link to="/admin/messages">Messages</Link>
                    <Link to="/admin/settings" className="active">Settings</Link>
                </nav>

            </aside>

            {/* MAIN CONTENT */}
            <main className="settings-main">

                <div className="settings-header">
                    <h1>Admin Settings</h1>
                    <p>Manage your administrator account and security.</p>
                </div>

                {/* ACCOUNT INFORMATION */}
                <div className="settings-card">

                    <h2>Account Information</h2>

                    <div className="settings-field">
                        <label>Name</label>
                        <input
                            type="text"
                            value={admin.name}
                            readOnly
                        />
                    </div>

                    <div className="settings-field">
                        <label>Email</label>
                        <input
                            type="email"
                            value={admin.email}
                            readOnly
                        />
                    </div>

                    <div className="settings-field">
                        <label>Phone</label>
                        <input
                            type="text"
                            value={admin.phone}
                            readOnly
                        />
                    </div>

                    <div className="settings-field">
                        <label>Account Role</label>
                        <input
                            type="text"
                            value="Administrator"
                            readOnly
                        />
                    </div>

                </div>

                {/* CHANGE PASSWORD */}
                <div className="settings-card">

                    <h2>Change Password</h2>

                    <form onSubmit={handleChangePassword}>

                        <div className="settings-field">
                            <label>Current Password</label>
                            <input
                                type="password"
                                name="currentPassword"
                                value={passwordData.currentPassword}
                                onChange={handlePasswordChange}
                                required
                            />
                        </div>

                        <div className="settings-field">
                            <label>New Password</label>
                            <input
                                type="password"
                                name="newPassword"
                                value={passwordData.newPassword}
                                onChange={handlePasswordChange}
                                minLength="6"
                                required
                            />
                        </div>

                        <div className="settings-field">
                            <label>Confirm New Password</label>
                            <input
                                type="password"
                                name="confirmPassword"
                                value={passwordData.confirmPassword}
                                onChange={handlePasswordChange}
                                minLength="6"
                                required
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={passwordLoading}
                        >
                            {passwordLoading
                                ? "Changing..."
                                : "Change Password"}
                        </button>

                    </form>

                </div>

                {/* LOGOUT */}
                <div className="settings-card logout-card">

                    <h2>Account Security</h2>

                    <p>
                        Logout from your ShelfLife administrator account.
                    </p>

                    <button onClick={handleLogout}>
                        Logout
                    </button>

                </div>

            </main>

        </div>
    );
}

export default AdminSettings;