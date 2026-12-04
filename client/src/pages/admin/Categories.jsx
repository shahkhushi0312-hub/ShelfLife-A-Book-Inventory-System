import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../../styles/Categories.css';

function Categories() {
    const navigate = useNavigate();
    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchBooks = async () => {
            try {
                const response = await fetch('http://localhost:5000/api/books');
                const data = await response.json();

                setBooks(Array.isArray(data) ? data : data.books || []);
            } catch (error) {
                console.error('Failed to fetch books:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchBooks();
    }, []);

    // Extract unique categories
    const categories = [...new Set(
        books.map(book => book.category?.trim()).filter(Boolean)
    )];

    return (
        <div className="categories-page">

            {/* Sidebar */}
            <aside className="categories-sidebar">
                <h2 className="categories-brand">
                    ShelfLife<span>.</span>
                </h2>

                <p className="categories-subtitle">
                    BOOK INVENTORY SYSTEM
                </p>

                <p className="categories-nav-heading">MAIN MENU</p>

                <nav className="categories-nav">
                    <a href="/admin/dashboard">▦ Dashboard</a>
                    <a href="/admin/books">▤ Books</a>
                    <a href="/admin/categories" className="active">▧ Categories</a>
                    <a href="/admin/orders">▣ Orders</a>
                    <a href="/admin/customers">♙ Customers</a>

                    <p className="categories-nav-heading">MANAGEMENT</p>

                    <a href="/admin/inventory">▥ Inventory</a>
                    <a href="/admin/reports">▤ Reports</a>
                    <a href="/admin/messages">✉ Messages</a>
                    <a href="/admin/settings">⚙ Settings</a>
                </nav>
            </aside>

            {/* Main Content */}
            <main className="categories-main">
                <div className="categories-topbar">
                    <div>
                        <h1 className="categories-page-title">Categories</h1>
                        <p className="categories-page-subtitle">
                            View all book categories available in your store.
                        </p>
                    </div>

                    <button
                        onClick={() => navigate('/admin/dashboard')}
                        className="categories-back-button"
                    >
                        Back to Dashboard
                    </button>
                </div>

                {/* Category Statistics */}
                <div className="categories-stat-card">
                    <p className="categories-stat-label">
                        Total Categories
                    </p>

                    <h2 className="categories-stat-value">
                        {loading ? '...' : categories.length}
                    </h2>
                </div>

                {/* Category Cards */}
                {loading ? (
                    <p className="categories-loading">Loading categories...</p>
                ) : categories.length === 0 ? (
                    <div className="categories-empty-state">
                        No categories found. Add books with categories first.
                    </div>
                ) : (
                    <div className="categories-grid">
                        {categories.map((category) => {
                            const categoryBooks = books.filter(
                                book => book.category?.trim() === category
                            );

                            return (
                                <div key={category} className="category-card">
                                    <div className="category-icon">
                                        📚
                                    </div>

                                    <h4>{category}</h4>

                                    <p>
                                        {categoryBooks.length}{' '}
                                        {categoryBooks.length === 1 ? 'book' : 'books'}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                )}
            </main>
        </div>
    );
}

export default Categories;