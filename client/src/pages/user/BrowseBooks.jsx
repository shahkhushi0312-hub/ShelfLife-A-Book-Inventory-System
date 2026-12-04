
import { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { addToCart, getCart } from '../../utils/cart';
import '../../styles/BrowseBooks.css';

function BrowseBooks() {
    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const [searchParams] = useSearchParams();
    const navigate = useNavigate();

    const initialCategory = searchParams.get('category') || '';

    const [search, setSearch] = useState('');
    const [category, setCategory] = useState(initialCategory);
    const [sort, setSort] = useState('');

    useEffect(() => {
        const fetchBooks = async () => {
            try {
                const response = await fetch('http://localhost:5000/api/books');

                if (!response.ok) {
                    throw new Error('Failed to load books.');
                }

                const data = await response.json();

                const bookList = Array.isArray(data)
                    ? data
                    : Array.isArray(data.books)
                        ? data.books
                        : [];

                setBooks(bookList);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchBooks();
    }, []);

    // Add a book to the logged-in customer's cart
    const handleAddToCart = (book) => {
        const user = JSON.parse(
            localStorage.getItem('shelflifeUser') || 'null'
        );

        if (!user || !(user.id || user._id)) {
            alert('Please login to add books to your cart.');
            navigate('/login');
            return;
        }

        if (!book.stockQuantity || book.stockQuantity < 1) {
            alert('Sorry, this book is currently out of stock.');
            return;
        }

        const cart = getCart();

        const existingBook = cart.find(
            (item) => item._id === book._id
        );

        const currentQuantity = existingBook
            ? existingBook.quantity
            : 0;

        if (currentQuantity + 1 > book.stockQuantity) {
            alert('Sorry, the available stock limit has been reached.');
            return;
        }

        addToCart(book, 1);

        alert(`${book.title} added to your cart successfully!`);
    };

    const filteredBooks = books
        .filter((book) => {
            const searchText = search.toLowerCase();

            const matchesSearch =
                (book.title || '').toLowerCase().includes(searchText) ||
                (book.author || '').toLowerCase().includes(searchText);

            const matchesCategory =
                category === '' || book.category === category;

            return matchesSearch && matchesCategory;
        })
        .sort((a, b) => {
            if (sort === 'low-high') return a.price - b.price;
            if (sort === 'high-low') return b.price - a.price;
            return 0;
        });

    return (
        <div className="browse-page">

            {/* Navbar */}
            <nav className="navbar navbar-expand-lg bg-white shadow-sm px-4 py-3">
                <Link className="navbar-brand fw-bold fs-3" to="/home">
                    ShelfLife<span style={{ color: '#d97845' }}>.</span>
                </Link>

                <div className="ms-auto d-flex gap-3">
                    <Link className="nav-link" to="/home">Home</Link>
                    <Link className="nav-link" to="/wishlist">Wishlist</Link>
                    <Link className="nav-link" to="/cart">Cart</Link>
                </div>
            </nav>

            {/* Page Heading */}
            <section className="browse-heading text-center">
                <p className="text-uppercase fw-semibold">Discover Stories</p>
                <h1>Explore Our Books</h1>
                <p>Find the perfect book for your next reading journey.</p>
            </section>

            {/* Search and Filters */}
            <section className="container py-4">
                <div className="row g-3 align-items-center">

                    <div className="col-lg-5">
                        <input
                            type="text"
                            className="form-control browse-input"
                            placeholder="Search by book title or author..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>

                    <div className="col-lg-3">
                        <select
                            className="form-select browse-input"
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                        >
                            <option value="">All Categories</option>
                            <option value="Fiction">Fiction</option>
                            <option value="Mystery">Mystery</option>
                            <option value="Romance">Romance</option>
                            <option value="Technology">Technology</option>
                            <option value="Science">Science</option>
                            <option value="Education">Education</option>
                        </select>
                    </div>

                    <div className="col-lg-3">
                        <select
                            className="form-select browse-input"
                            value={sort}
                            onChange={(e) => setSort(e.target.value)}
                        >
                            <option value="">Sort by Price</option>
                            <option value="low-high">Price: Low to High</option>
                            <option value="high-low">Price: High to Low</option>
                        </select>
                    </div>

                    <div className="col-lg-1">
                        <button
                            className="btn btn-outline-dark w-100"
                            onClick={() => {
                                setSearch('');
                                setCategory('');
                                setSort('');
                            }}
                        >
                            Clear
                        </button>
                    </div>

                </div>
            </section>

            {/* Books */}
            <section className="container py-4">
                <h4 className="fw-bold mb-4">
                    Available Books ({filteredBooks.length})
                </h4>

                {loading ? (
                    <p className="text-center">Loading books...</p>
                ) : error ? (
                    <p className="text-center text-danger">{error}</p>
                ) : filteredBooks.length === 0 ? (
                    <p className="text-center py-5">
                        No books found. Try another search.
                    </p>
                ) : (
                    <div className="row g-4">
                        {filteredBooks.map((book) => (
                            <div className="col-12 col-md-4 col-lg-3" key={book._id}>
                                <div className="card browse-book-card h-100">

                                    <img
                                        src={
                                            book.coverImage ||
                                            'https://placehold.co/400x550?text=No+Book+Cover'
                                        }
                                        alt={book.title}
                                        className="card-img-top"
                                    />

                                    <div className="card-body">
                                        <span className="book-category">
                                            {book.category}
                                        </span>

                                        <h5 className="fw-bold mt-2">
                                            {book.title}
                                        </h5>

                                        <p className="text-muted">
                                            {book.author}
                                        </p>

                                        <h5>₹{book.price}</h5>

                                        <p className={
                                            book.stockQuantity > 0
                                                ? 'text-success'
                                                : 'text-danger'
                                        }>
                                            {book.stockQuantity > 0
                                                ? 'In Stock'
                                                : 'Out of Stock'}
                                        </p>

                                        <Link
                                            to={`/book/${book._id}`}
                                            className="btn btn-dark w-100 mb-2"
                                        >
                                            View Details
                                        </Link>

                                        <button
                                            className="btn btn-dark w-100"
                                            onClick={() => handleAddToCart(book)}
                                            disabled={book.stockQuantity < 1}
                                        >
                                            {book.stockQuantity > 0
                                                ? 'Add to Cart'
                                                : 'Out of Stock'}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </section>

            {/* Footer */}
            <footer className="home-footer text-center py-4 mt-5">
                <h4 className="fw-bold">ShelfLife.</h4>
                <p>Reconnect with the joy of reading.</p>
                <p className="mb-0">© 2026 ShelfLife. All rights reserved.</p>
            </footer>

        </div>
    );
}

export default BrowseBooks;
