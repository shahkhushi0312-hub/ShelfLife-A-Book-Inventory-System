import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../../styles/AdminMessages.css";

function AdminMessages() {
    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchMessages = async () => {
        try {
            const token = localStorage.getItem("shelflifeToken");

            const response = await fetch(
                "http://localhost:5000/api/messages",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Failed to fetch messages");
            }

            setMessages(data.messages || []);

        } catch (error) {
            console.error("Error fetching messages:", error);
            alert(error.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
    const loadMessages = async () => {
        await fetchMessages();
    };

    loadMessages();
}, []);

    const markAsRead = async (id) => {
        try {
            const token = localStorage.getItem("shelflifeToken");

            const response = await fetch(
                `http://localhost:5000/api/messages/${id}/read`,
                {
                    method: "PUT",
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Failed to update message");
            }

            setMessages(prevMessages =>
                prevMessages.map(msg =>
                    msg._id === id
                        ? { ...msg, status: "Read" }
                        : msg
                )
            );

        } catch (error) {
            alert(error.message);
        }
    };

    if (loading) {
        return (
            <div className="messages-loading">
                <h2>Loading Messages...</h2>
            </div>
        );
    }

    return (
        <div className="admin-messages-page">

            {/* SIDEBAR */}
            <aside className="messages-sidebar">

                <h2 className="messages-brand">ShelfLife</h2>

                <p className="messages-sidebar-subtitle">
                    ADMIN PANEL
                </p>

                <p className="messages-nav-heading">
                    Management
                </p>

                <nav className="messages-nav">
                    <Link to="/admin/dashboard">Dashboard</Link>
                    <Link to="/admin/books">Manage Books</Link>
                    <Link to="/admin/categories">Categories</Link>
                    <Link to="/admin/orders">Orders</Link>
                    <Link to="/admin/customers">Customers</Link>
                    <Link to="/admin/inventory">Inventory</Link>
                    <Link to="/admin/reports">Reports</Link>
                    <Link to="/admin/messages" className="active">Messages</Link>
                    <Link to="/admin/settings">Settings</Link>
                </nav>

            </aside>

            {/* MAIN CONTENT */}
            <main className="messages-main">

                <div className="messages-header">
                    <h1>Customer Messages</h1>
                    <p>
                        View and manage messages received from customers.
                    </p>
                </div>

                {/* SUMMARY */}
                <div className="messages-summary">

                    <div>
                        <h3>Total Messages</h3>
                        <h2>{messages.length}</h2>
                    </div>

                    <div>
                        <h3>Unread Messages</h3>
                        <h2>
                            {messages.filter(
                                msg => msg.status === "Unread"
                            ).length}
                        </h2>
                    </div>

                </div>

                {/* MESSAGE LIST */}
                <div className="messages-list">

                    {messages.length === 0 ? (
                        <p className="no-messages">
                            No customer messages received yet.
                        </p>
                    ) : (
                        messages.map(msg => (
                            <div className="message-card" key={msg._id}>

                                <div className="message-card-header">
                                    <h3>{msg.subject}</h3>

                                    <span className={
                                        msg.status === "Unread"
                                            ? "message-unread"
                                            : "message-read"
                                    }>
                                        {msg.status}
                                    </span>
                                </div>

                                <p>
                                    <strong>Name:</strong> {msg.name}
                                </p>

                                <p>
                                    <strong>Email:</strong> {msg.email}
                                </p>

                                <p>
                                    <strong>Message:</strong>
                                </p>

                                <p className="message-content">
                                    {msg.message}
                                </p>

                                <p className="message-date">
                                    {new Date(msg.createdAt).toLocaleString()}
                                </p>

                                {msg.status === "Unread" && (
                                    <button
                                        onClick={() => markAsRead(msg._id)}
                                    >
                                        Mark as Read
                                    </button>
                                )}

                            </div>
                        ))
                    )}

                </div>

            </main>

        </div>
    );
}

export default AdminMessages;