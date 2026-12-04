
import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import '../../styles/AdminDashboard.css';

function AdminDashboard() {
    const navigate = useNavigate();

    const [books, setBooks] = useState([]);
    const [orders, setOrders] = useState([]);
    const [customerCount, setCustomerCount] = useState(0);

    const [loading, setLoading] = useState(true);
    const [statsLoading, setStatsLoading] = useState(true);
    const [error, setError] = useState('');

    // Fetch books
    useEffect(() => {
        const fetchBooks = async () => {
            try {
                const response = await fetch(
                    'http://localhost:5000/api/books'
                );

                if (!response.ok) {
                    throw new Error('Unable to fetch books');
                }

                const data = await response.json();
                setBooks(Array.isArray(data) ? data : data.books || []);

            } catch (err) {
                setError('Could not connect to the server.');
                console.error(err);

            } finally {
                setLoading(false);
            }
        };

        fetchBooks();
    }, []);

    // Fetch orders and customers
    useEffect(() => {
        const fetchDashboardStats = async () => {
            try {
                const token = localStorage.getItem('shelflifeToken');

                if (!token) {
                    throw new Error('Please login as admin.');
                }

                const headers = {
                    Authorization: `Bearer ${token}`
                };

                // Fetch all orders
                const ordersResponse = await fetch(
                    'http://localhost:5000/api/orders',
                    { headers }
                );

                if (!ordersResponse.ok) {
                    throw new Error('Unable to fetch orders');
                }

                const ordersData = await ordersResponse.json();

                setOrders(
                    Array.isArray(ordersData)
                        ? ordersData
                        : ordersData.orders || []
                );

                // Fetch total customers
                const customersResponse = await fetch(
                    'http://localhost:5000/api/auth/customers/count',
                    { headers }
                );

                if (!customersResponse.ok) {
                    throw new Error('Unable to fetch customers');
                }

                const customersData = await customersResponse.json();

                setCustomerCount(customersData.totalCustomers || 0);

            } catch (err) {
                console.error('Dashboard statistics error:', err);

            } finally {
                setStatsLoading(false);
            }
        };

        fetchDashboardStats();
    }, []);

    // Calculate revenue from delivered orders only
    const totalRevenue = orders
        .filter(order => order.orderStatus === 'Delivered')
        .reduce((total, order) => total + Number(order.totalAmount || 0), 0);

    return (
        <div className="dashboard">

            {/* Sidebar */}
            <aside className="sidebar">
                <h2 className="brand">Shel<span style={{ color: '#d97845' }}>f</span>Life<span style={{ color: '#d97845' }}>.</span></h2>
                <p className="brand-subtitle">BOOK INVENTORY SYSTEM</p>

                <p className="nav-heading">MAIN MENU</p>
                <a href="#" className="nav-link active">▦ Dashboard</a>
                <a href="/admin/books" className="nav-link">▤ Books</a>
                <a href="/admin/categories" className="nav-link">▧ Categories</a>
                <a href="/admin/orders" className="nav-link">▣ Orders</a>
                <a href="/admin/customers" className="nav-link">♙ Customers</a>
                <p className="nav-heading">MANAGEMENT</p>
                <a href="/admin/inventory" className="nav-link">▥ Inventory</a>
                <a href="/admin/reports" className="nav-link">▤ Reports</a>
                <a href="/admin/messages" className="nav-link">✉ Messages</a>
                <a href="/admin/settings" className="nav-link">⚙ Settings</a>
            </aside>

            {/* Main Dashboard */}
            <main className="main-content">

                <div className="topbar">
                    <div>
                        <p className="welcome-text">Welcome back,</p>
                        <p className="admin-name">Administrator</p>
                    </div>
                    <div className="profile-circle">A</div>
                </div>

                <h1 className="page-title">Dashboard</h1>
                <p className="page-subtitle">
                    Here's what's happening with your bookstore today.
                </p>

                {/* Statistics */}
                <div className="stats-grid">

                    <div className="stat-card">
                        <p className="stat-label">Total Books</p>
                        <h2 className="stat-value">
                            {loading ? '...' : books.length}
                        </h2>
                    </div>

                    <div className="stat-card">
                        <p className="stat-label">Total Orders</p>
                        <h2 className="stat-value">
                            {statsLoading ? '...' : orders.length}
                        </h2>
                    </div>

                    <div className="stat-card">
                        <p className="stat-label">Total Customers</p>
                        <h2 className="stat-value">
                            {statsLoading ? '...' : customerCount}
                        </h2>
                    </div>

                    <div className="stat-card">
                        <p className="stat-label">Total Revenue</p>
                        <h2 className="stat-value">
                            {statsLoading
                                ? '...'
                                : `₹${totalRevenue.toLocaleString('en-IN')}`}
                        </h2>
                    </div>

                </div>

                {/* Recent Books */}
                <div className="content-card">

                    <h3 className="section-title">Recent Books</h3>

                    <p className="section-description">
                        Books currently available in your inventory.
                    </p>

                    {loading ? (
                        <div className="empty-state">
                            Loading books...
                        </div>
                    ) : error ? (
                        <div className="empty-state text-danger">
                            {error}
                        </div>
                    ) : books.length === 0 ? (
                        <div className="empty-state">
                            No books available yet. Add your first book.
                        </div>
                    ) : (
                        <div className="table-responsive">
                            <table className="table align-middle">
                                <thead>
                                    <tr>
                                        <th>Book Title</th>
                                        <th>Author</th>
                                        <th>Category</th>
                                        <th>Price</th>
                                        <th>Stock</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {books.slice(0, 5).map((book) => (
                                        <tr key={book._id}>
                                            <td>{book.title}</td>
                                            <td>{book.author}</td>
                                            <td>{book.category}</td>
                                            <td>₹{book.price}</td>
                                            <td>{book.stockQuantity}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}

                </div>

                {/* Quick Actions */}
                <div className="content-card">
                    <h3 className="section-title">Quick Actions</h3>

                    <p className="section-description">
                        Manage your bookstore easily.
                    </p>

                    <div className="quick-actions">
                        <button
                            className="action-button"
                            onClick={() => navigate('/admin/books')}
                        >
                            + Add New Book
                        </button>

                        <button
                            className="action-button"
                            onClick={() => navigate('/admin/orders')}
                        >
                            View Orders
                        </button>

                        <button className="action-button">
                            Manage Inventory
                        </button>
                    </div>
                </div>

            </main>
        </div>
    );
}

export default AdminDashboard;
