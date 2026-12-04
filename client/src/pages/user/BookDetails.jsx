
import { addToCart } from '../../utils/cart';
import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import '../../styles/BookDetails.css';

function BookDetails() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [book, setBook] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [quantity, setQuantity] = useState(1);

    useEffect(() => {
        const fetchBook = async () => {
            try {
                const response = await fetch(
                    `http://localhost:5000/api/books/${id}`
                );

                if (!response.ok) {
                    throw new Error('Book not found.');
                }

                const data = await response.json();
                setBook(data.book || data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchBook();
    }, [id]);

    const handleAddToCart = () => {
        const user = JSON.parse(
            localStorage.getItem('shelflifeUser') || 'null'
        );

        if (!user || !(user.id || user._id)) {
            alert('Please login to add books to your cart.');
            navigate('/login');
            return;
        }

        if (quantity < 1 || quantity > book.stockQuantity) {
            alert('Selected quantity is not available.');
            return;
        }

        addToCart(book, quantity);

        alert('Book added to your cart successfully!');
    };

    if (loading) {
        return <p className="text-center mt-5">Loading book details...</p>;
    }

    if (error || !book) {
        return (
            <div className="text-center mt-5">
                <h3>{error || 'Book not found.'}</h3>
                <Link to="/shop" className="btn btn-dark mt-3">
                    Back to Browse Books
                </Link>
            </div>
        );
    }

    return (
        <div className="book-details-page">

            {/* Navbar */}
            <nav className="navbar bg-white shadow-sm px-4 py-3">
                <Link className="navbar-brand fw-bold fs-3" to="/home">
                    ShelfLife<span style={{ color: '#d97845' }}>.</span>
                </Link>

                <Link to="/shop" className="btn btn-outline-dark">
                    Back to Books
                </Link>
            </nav>

            {/* Book Details */}
            <div className="container py-5">
                <div className="row g-5 align-items-center">

                    <div className="col-md-5 text-center">
                        <img
                            src={
                                book.coverImage ||
                                'https://placehold.co/400x550?text=No+Book+Cover'
                            }
                            alt={book.title}
                            className="book-details-image"
                        />
                    </div>

                    <div className="col-md-7">

                        <span className="book-details-category">
                            {book.category}
                        </span>

                        <h1 className="fw-bold mt-3">
                            {book.title}
                        </h1>

                        <p className="text-muted fs-5">
                            By {book.author}
                        </p>

                        <h2 className="book-details-price">
                            ₹{book.price}
                        </h2>

                        <p className={
                            book.stockQuantity > 0
                                ? 'text-success fw-semibold'
                                : 'text-danger fw-semibold'
                        }>
                            {book.stockQuantity > 0
                                ? `${book.stockQuantity} copies available`
                                : 'Out of Stock'}
                        </p>

                        <hr />

                        <h5 className="fw-bold">About This Book</h5>

                        <p className="book-description">
                            {book.description || 'No description available for this book.'}
                        </p>

                        {book.stockQuantity > 0 && (
                            <>
                                <div className="d-flex align-items-center gap-3 my-4">
                                    <label className="fw-semibold">
                                        Quantity:
                                    </label>

                                    <button
                                        className="btn btn-outline-dark"
                                        disabled={quantity <= 1}
                                        onClick={() =>
                                            setQuantity(quantity - 1)
                                        }
                                    >
                                        -
                                    </button>

                                    <span className="fw-bold">
                                        {quantity}
                                    </span>

                                    <button
                                        className="btn btn-outline-dark"
                                        disabled={quantity >= book.stockQuantity}
                                        onClick={() =>
                                            setQuantity(quantity + 1)
                                        }
                                    >
                                        +
                                    </button>
                                </div>

                                <button
                                    className="btn btn-dark btn-lg"
                                    onClick={handleAddToCart}
                                >
                                    Add to Cart
                                </button>
                            </>
                        )}

                        <p className="text-muted mt-4">
                            Welcome to ShelfLife – Reconnect with the joy of reading.
                        </p>

                    </div>
                </div>
            </div>

        </div>
    );
}

export default BookDetails;
