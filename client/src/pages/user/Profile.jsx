
import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../../styles/Profile.css';

function Profile() {
    const navigate = useNavigate();

    const [profile, setProfile] = useState({
        name: '',
        email: '',
        phone: ''
    });

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState('');
    const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
});

const [passwordLoading, setPasswordLoading] = useState(false);

    const token = localStorage.getItem('shelflifeToken');

    useEffect(() => {
        const fetchProfile = async () => {
            if (!token) {
                navigate('/login');
                return;
            }

            try {
                const response = await fetch(
                    'http://localhost:5000/api/auth/me',
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(data.message || 'Unable to load profile.');
                }

                const user = data.user || data;

                setProfile({
                    name: user.name || '',
                    email: user.email || '',
                    phone: user.phone || ''
                });

            } catch (error) {
                setMessage(error.message);
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();
    }, [token, navigate]);

    const handleChange = (e) => {
        setProfile({
            ...profile,
            [e.target.name]: e.target.value
        });
    };

    const handleUpdate = async (e) => {
        e.preventDefault();
        setSaving(true);
        setMessage('');

        try {
            const response = await fetch(
                'http://localhost:5000/api/auth/profile',
                {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json',
                        Authorization: `Bearer ${token}`
                    },
                    body: JSON.stringify(profile)
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Profile update failed.');
            }

            const updatedUser = data.user || data;

            const existingUser = JSON.parse(
                localStorage.getItem('shelflifeUser') || '{}'
            );

            localStorage.setItem(
                'shelflifeUser',
                JSON.stringify({
                    ...existingUser,
                    name: updatedUser.name || profile.name,
                    email: updatedUser.email || profile.email,
                    phone: updatedUser.phone || profile.phone
                })
            );

            setMessage('Profile updated successfully!');

        } catch (error) {
            setMessage(error.message);
        } finally {
            setSaving(false);
        }
    };

    // PASSWORD INPUT
const handlePasswordChange = (e) => {
    setPasswordData({
        ...passwordData,
        [e.target.name]: e.target.value
    });
};

// CHANGE PASSWORD
const handleChangePassword = async (e) => {
    e.preventDefault();

    if (passwordData.newPassword !== passwordData.confirmPassword) {
        alert("New passwords do not match!");
        return;
    }

    if (passwordData.newPassword.length < 6) {
        alert("New password must be at least 6 characters.");
        return;
    }

    try {
        setPasswordLoading(true);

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
            throw new Error(data.message || "Password change failed.");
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

    if (loading) {
        return <p className="text-center mt-5">Loading your profile...</p>;
    }

    return (
        <div className="profile-page">

            <nav className="navbar navbar-expand-lg bg-white shadow-sm px-4 py-3">
                <Link className="navbar-brand fw-bold fs-3" to="/home">
                    ShelfLife<span style={{ color: '#d97845' }}>.</span>
                </Link>

                <div className="ms-auto d-flex gap-3">
                    <Link className="nav-link" to="/home">Home</Link>
                    <Link className="nav-link" to="/shop">Books</Link>
                    <Link className="nav-link" to="/cart">Cart</Link>
                </div>
            </nav>

            <div className="container py-5">
                <div className="profile-card mx-auto">

                    <div className="text-center mb-4">
                        <div className="profile-avatar">
                            {profile.name.charAt(0).toUpperCase()}
                        </div>

                        <h2 className="fw-bold mt-3">My Profile</h2>
                        <p className="text-muted">
                            Manage your ShelfLife account details.
                        </p>
                    </div>

                    <form onSubmit={handleUpdate}>

                        <div className="mb-3">
                            <label className="form-label">Full Name</label>
                            <input
                                type="text"
                                name="name"
                                className="form-control"
                                value={profile.name}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="mb-3">
                            <label className="form-label">Email Address</label>
                            <input
                                type="email"
                                name="email"
                                className="form-control"
                                value={profile.email}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="mb-4">
                            <label className="form-label">Phone Number</label>
                            <input
                                type="tel"
                                name="phone"
                                className="form-control"
                                value={profile.phone}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        {message && (
                            <p className="text-center">{message}</p>
                        )}

                        <button
                            type="submit"
                            className="btn profile-save-btn w-100"
                            disabled={saving}
                        >
                            {saving ? 'Saving...' : 'Save Changes'}
                        </button>

                    </form>
                </div>
                {/* CHANGE PASSWORD */}
                <div className="profile-card mx-auto mt-4">

                    <div className="text-center mb-4">
                        <h3 className="fw-bold">Change Password</h3>
                        <p className="text-muted">
                            Update your password to keep your account secure.
                        </p>
                    </div>

                    <form onSubmit={handleChangePassword}>

                        <div className="mb-3">
                            <label className="form-label">Current Password</label>
                            <input
                                type="password"
                                name="currentPassword"
                                className="form-control"
                                value={passwordData.currentPassword}
                                onChange={handlePasswordChange}
                                required
                            />
                        </div>

                        <div className="mb-3">
                            <label className="form-label">New Password</label>
                            <input
                                type="password"
                                name="newPassword"
                                className="form-control"
                                value={passwordData.newPassword}
                                onChange={handlePasswordChange}
                                minLength={6}
                                required
                            />
                        </div>

                        <div className="mb-4">
                            <label className="form-label">Confirm New Password</label>
                            <input
                                type="password"
                                name="confirmPassword"
                                className="form-control"
                                value={passwordData.confirmPassword}
                                onChange={handlePasswordChange}
                                minLength={6}
                                required
                            />
                        </div>

                        <button
                            type="submit"
                            className="btn profile-save-btn w-100"
                            disabled={passwordLoading}
                        >
                            {passwordLoading
                                ? "Changing Password..."
                                : "Change Password"}
                        </button>

                    </form>
                </div>
            </div>

        </div>
    );
}

export default Profile;
