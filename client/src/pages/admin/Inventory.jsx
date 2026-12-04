import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import '../../styles/Inventory.css';

function Inventory() {
    const navigate = useNavigate();

    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchBooks = async () => {
            try {
                const response = await fetch(
                    'http://localhost:5000/api/books'
                );

                if (!response.ok) {
                    throw new Error('Unable to fetch inventory');
                }

                const data = await response.json();

                setBooks(Array.isArray(data) ? data : data.books || []);

            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchBooks();
    }, []);

    const totalStock = books.reduce(
        (total, book) => total + Number(book.stockQuantity || 0),
        0
    );

    const lowStock = books.filter(
        book => Number(book.stockQuantity) > 0 &&
                Number(book.stockQuantity) <= 10
    );

    const outOfStock = books.filter(
        book => Number(book.stockQuantity) <= 0
    );

    const getStockStatus = (quantity) => {
        if (Number(quantity) <= 0) return 'Out of Stock';
        if (Number(quantity) <= 10) return 'Low Stock';
        return 'In Stock';
    };

    return (
        <div className="inventory-page">

            {/* SIDEBAR */}
            <aside className="inventory-sidebar">

                <h2 className="inventory-brand">ShelfLife</h2>
                <p className="inventory-sidebar-subtitle">
                    ADMIN PANEL
                </p>

                <p className="inventory-nav-heading">
                    Management
                </p>

                <nav className="inventory-nav">
                    <Link to="/admin/dashboard">Dashboard</Link>
                    <Link to="/admin/books">Manage Books</Link>
                    <Link to="/admin/categories">Categories</Link>
                    <Link to="/admin/orders">Orders</Link>
                    <Link to="/admin/customers">Customers</Link>
                    <Link to="/admin/inventory" className="active">Inventory</Link>
                    <Link to="/admin/reports">Reports</Link>
                    <Link to="/admin/messages">Messages</Link>
                    <Link to="/admin/settings">Settings</Link>
                </nav>

            </aside>

            {/* MAIN CONTENT */}
            <main className="inventory-main">

                <div className="inventory-header">
                    <div>
                        <h1>Inventory Management</h1>
                        <p>Monitor and manage your bookstore stock levels.</p>
                    </div>

                    <button onClick={() => navigate('/admin/dashboard')}>
                        Back to Dashboard
                    </button>
                </div>

                {/* STAT CARDS */}
                <div className="inventory-stats">

                    <div className="inventory-card">
                        <p>Total Book Types</p>
                        <h2>{loading ? '...' : books.length}</h2>
                    </div>

                    <div className="inventory-card">
                        <p>Total Stock Units</p>
                        <h2>{loading ? '...' : totalStock}</h2>
                    </div>

                    <div className="inventory-card">
                        <p>Low Stock Books</p>
                        <h2>{loading ? '...' : lowStock.length}</h2>
                    </div>

                    <div className="inventory-card">
                        <p>Out of Stock</p>
                        <h2>{loading ? '...' : outOfStock.length}</h2>
                    </div>

                </div>

                {/* INVENTORY TABLE */}
                <div className="inventory-table-card">

                    <h3>Book Inventory</h3>

                    {loading ? (
                        <p className="inventory-message">
                            Loading inventory...
                        </p>
                    ) : error ? (
                        <p className="inventory-error">{error}</p>
                    ) : books.length === 0 ? (
                        <p className="inventory-message">
                            No books available.
                        </p>
                    ) : (

                        <div className="table-responsive">

                            <table className="inventory-table">

                                <thead>
                                    <tr>
                                        <th>Book Title</th>
                                        <th>Author</th>
                                        <th>Available Stock</th>
                                        <th>Stock Status</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {books.map(book => (
                                        <tr key={book._id}>
                                            <td>{book.title}</td>
                                            <td>{book.author}</td>
                                            <td>{book.stockQuantity}</td>
                                            <td>
                                                <span className={`stock-badge ${
                                                    getStockStatus(book.stockQuantity)
                                                        .toLowerCase()
                                                        .replaceAll(' ', '-')
                                                }`}>
                                                    {getStockStatus(book.stockQuantity)}
                                                </span>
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

export default Inventory;
