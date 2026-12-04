
import { useEffect, useState } from 'react';
import '../../styles/ManageBooks.css';

function ManageBooks() {
    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [message, setMessage] = useState('');

    const [form, setForm] = useState({
        title: '',
        author: '',
        category: '',
        price: '',
        description: '',
        stockQuantity: '',
        coverImage: ''
    });

    const [editingId, setEditingId] = useState(null);

    // Get all books from MongoDB through our backend
    const fetchBooks = async () => {
        try {
            setError('');

            const response = await fetch(
                'http://localhost:5000/api/books'
            );

            if (!response.ok) {
                throw new Error('Could not load books.');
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

    useEffect(() => {
    const loadBooks = async () => {
        await fetchBooks();
    };

    loadBooks();
}, []);

    // Update form values when the admin types
    const handleChange = (e) => {
        const { name, value } = e.target;

        setForm({
            ...form,
            [name]: value
        });
    };

    // Clear the form
    const resetForm = () => {
        setForm({
            title: '',
            author: '',
            category: '',
            price: '',
            description: '',
            stockQuantity: '',
            coverImage: ''
        });

        setEditingId(null);
    };

    // Add or update a book
    const handleSubmit = async (e) => {
        e.preventDefault();

        setMessage('');
        setError('');

        const bookData = {
            ...form,
            price: Number(form.price),
            stockQuantity: Number(form.stockQuantity)
        };

        try {
            const url = editingId
                ? `http://localhost:5000/api/books/${editingId}`
                : 'http://localhost:5000/api/books/add';

            const response = await fetch(url, {
                method: editingId ? 'PUT' : 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(bookData)
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || 'Operation failed.');
            }

            setMessage(
                editingId
                    ? 'Book updated successfully!'
                    : 'Book added successfully!'
            );

            resetForm();
            await fetchBooks();

        } catch (err) {
            setError(err.message);
        }
    };

    // Load selected book into the form
    const handleEdit = (book) => {
        setForm({
            title: book.title || '',
            author: book.author || '',
            category: book.category || '',
            price: book.price ?? '',
            description: book.description || '',
            stockQuantity: book.stockQuantity ?? '',
            coverImage: book.coverImage || ''
        });

        setEditingId(book._id);
        setMessage('');
        setError('');

        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

    // Delete a book
    const handleDelete = async (id) => {
        const confirmed = window.confirm(
            'Are you sure you want to delete this book?'
        );

        if (!confirmed) return;

        setMessage('');
        setError('');

        try {
            const response = await fetch(
                `http://localhost:5000/api/books/${id}`,
                { method: 'DELETE' }
            );

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || 'Could not delete book.');
            }

            setMessage('Book deleted successfully!');
            await fetchBooks();

        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div className="manage-books-page">

            <div className="manage-books-header">
                <div>
                    <h1>Manage Books</h1>
                    <p>Add, update and manage your bookstore inventory.</p>
                </div>

                <a href="/admin/dashboard" className="back-dashboard">
                    Back to Dashboard
                </a>
            </div>

            {message && (
                <div className="success-message">{message}</div>
            )}

            {error && (
                <div className="error-message">{error}</div>
            )}

            {/* Add / Edit Book Form */}
            <div className="manage-card">
                <h2>{editingId ? 'Edit Book' : 'Add New Book'}</h2>

                <form onSubmit={handleSubmit}>

                    <div className="book-form-grid">

                        <div className="form-field">
                            <label>Book Title *</label>
                            <input
                                type="text"
                                name="title"
                                value={form.title}
                                onChange={handleChange}
                                placeholder="Enter book title"
                                required
                            />
                        </div>

                        <div className="form-field">
                            <label>Author *</label>
                            <input
                                type="text"
                                name="author"
                                value={form.author}
                                onChange={handleChange}
                                placeholder="Enter author name"
                                required
                            />
                        </div>

                        <div className="form-field">
                            <label>Category *</label>
                            <input
                                type="text"
                                name="category"
                                value={form.category}
                                onChange={handleChange}
                                placeholder="Example: Fiction"
                                required
                            />
                        </div>

                        <div className="form-field">
                            <label>Price (₹) *</label>
                            <input
                                type="number"
                                name="price"
                                value={form.price}
                                onChange={handleChange}
                                min="0"
                                placeholder="Enter price"
                                required
                            />
                        </div>

                        <div className="form-field">
                            <label>Stock Quantity *</label>
                            <input
                                type="number"
                                name="stockQuantity"
                                value={form.stockQuantity}
                                onChange={handleChange}
                                min="0"
                                placeholder="Enter quantity"
                                required
                            />
                        </div>

                        <div className="form-field">
                            <label>Cover Image URL</label>
                            <input
                                type="url"
                                name="coverImage"
                                value={form.coverImage}
                                onChange={handleChange}
                                placeholder="Paste image URL"
                            />
                        </div>

                        <div className="form-field full-width">
                            <label>Description</label>
                            <textarea
                                name="description"
                                value={form.description}
                                onChange={handleChange}
                                placeholder="Write a short description"
                                rows="3"
                            />
                        </div>

                    </div>

                    <div className="form-buttons">
                        <button type="submit" className="save-book-button">
                            {editingId ? 'Update Book' : 'Add Book'}
                        </button>

                        {editingId && (
                            <button
                                type="button"
                                className="cancel-book-button"
                                onClick={resetForm}
                            >
                                Cancel
                            </button>
                        )}
                    </div>

                </form>
            </div>

            {/* Books Table */}
            <div className="manage-card">
                <h2>All Books ({books.length})</h2>

                {loading ? (
                    <p>Loading books...</p>
                ) : books.length === 0 ? (
                    <p className="no-books">
                        No books found. Add your first book above.
                    </p>
                ) : (
                    <div className="table-responsive">
                        <table className="books-table">
                            <thead>
                                <tr>
                                    <th>Title</th>
                                    <th>Author</th>
                                    <th>Category</th>
                                    <th>Price</th>
                                    <th>Stock</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>

                            <tbody>
                                {books.map((book) => (
                                    <tr key={book._id}>
                                        <td>{book.title}</td>
                                        <td>{book.author}</td>
                                        <td>{book.category}</td>
                                        <td>₹{book.price}</td>
                                        <td>{book.stockQuantity}</td>
                                        <td>
                                            <button
                                                className="edit-button"
                                                onClick={() => handleEdit(book)}
                                            >
                                                Edit
                                            </button>

                                            <button
                                                className="delete-button"
                                                onClick={() => handleDelete(book._id)}
                                            >
                                                Delete
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

        </div>
    );
}

export default ManageBooks;
