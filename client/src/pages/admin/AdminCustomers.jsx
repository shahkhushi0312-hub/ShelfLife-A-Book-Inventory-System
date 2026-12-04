import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../../styles/AdminCustomers.css';

function AdminCustomers() {
    const navigate = useNavigate();

    const [customers, setCustomers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchCustomers = async () => {
            try {
                const token = localStorage.getItem('shelflifeToken');

                const response = await fetch(
                    'http://localhost:5000/api/auth/customers',
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(data.message || 'Failed to fetch customers');
                }

                setCustomers(data.customers || []);

            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchCustomers();
    }, []);

    return (
        <div className="customers-page">

            {/* Sidebar */}
            <aside className="customers-sidebar">
                <h2 className="customers-brand">
                    ShelfLife<span>.</span>
                </h2>

                <p className="customers-subtitle">
                    BOOK INVENTORY SYSTEM
                </p>

                <p className="customers-nav-heading">MAIN MENU</p>

                <nav className="customers-nav">
                    <a href="/admin/dashboard">▦ Dashboard</a>
                    <a href="/admin/books">▤ Books</a>
                    <a href="/admin/categories">▧ Categories</a>
                    <a href="/admin/orders">▣ Orders</a>
                    <a href="/admin/customers" className="active">♙ Customers</a>

                    <p className="customers-nav-heading">MANAGEMENT</p>

                    <a href="/admin/inventory">▥ Inventory</a>
                    <a href="/admin/reports">▤ Reports</a>
                    <a href="/admin/messages">✉ Messages</a>
                    <a href="/admin/settings">⚙ Settings</a>
                </nav>
            </aside>

            {/* Main Content */}
            <main className="customers-main">

                {/* Header */}
                <div className="customers-header">
                    <div>
                        <h1>Manage Customers</h1>

                        <p>
                            View all registered ShelfLife customers.
                        </p>
                    </div>

                    <button
                        onClick={() => navigate('/admin/dashboard')}
                    >
                        Back to Dashboard
                    </button>
                </div>

                {/* Customer Statistics */}
                <div className="customer-summary">
                    <h3>
                        Total Customers: {customers.length}
                    </h3>
                </div>

                {/* Customer Table */}
                <div className="customers-table-card">

                    {loading ? (
                        <p className="customer-message">
                            Loading customers...
                        </p>
                    ) : error ? (
                        <p className="customer-error">
                            {error}
                        </p>
                    ) : customers.length === 0 ? (
                        <p className="customer-message">
                            No customers registered yet.
                        </p>
                    ) : (
                        <div className="customers-table-wrapper">
                            <table className="customers-table">
                                <thead>
                                    <tr>
                                        <th>#</th>
                                        <th>Customer Name</th>
                                        <th>Email</th>
                                        <th>Phone</th>
                                        <th>Registration Date</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {customers.map((customer, index) => (
                                        <tr key={customer._id}>
                                            <td>{index + 1}</td>
                                            <td>{customer.name}</td>
                                            <td>{customer.email}</td>
                                            <td>{customer.phone}</td>
                                            <td>
                                                {customer.createdAt
                                                    ? new Date(customer.createdAt).toLocaleDateString('en-IN')
                                                    : 'N/A'}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}

                </div>

            </main>
        </div>
    );
}

export default AdminCustomers;