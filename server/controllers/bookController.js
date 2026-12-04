
const Book = require("../models/Book.js");

// Add a new book
const addBook = async (req, res) => {
    try {
        const {
            title,
            author,
            category,
            price,
            description,
            stockQuantity,
            coverImage
        } = req.body;

        const newBook = new Book({
            title,
            author,
            category,
            price,
            description,
            stockQuantity,
            coverImage
        });

        const savedBook = await newBook.save();

        res.status(201).json({
            message: "Book added successfully!",
            book: savedBook
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to add book",
            error: error.message
        });
    }
};

// Get all books
const getBooks = async (req, res) => {
    try {
        const books = await Book.find();

        res.status(200).json({
            message: "Books fetched successfully!",
            books: books
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch books",
            error: error.message
        });
    }
};


// Get a single book by ID
const getBookById = async (req, res) => {
    try {
        const book = await Book.findById(req.params.id);

        if (!book) {
            return res.status(404).json({
                message: "Book not found"
            });
        }

        res.status(200).json({
            message: "Book fetched successfully!",
            book: book
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch book",
            error: error.message
        });
    }
};


// Update an existing book
const updateBook = async (req, res) => {
    try {
        const updatedBook = await Book.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedBook) {
            return res.status(404).json({
                message: "Book not found"
            });
        }

        res.status(200).json({
            message: "Book updated successfully!",
            book: updatedBook
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to update book",
            error: error.message
        });
    }
};

 // Delete an existing book
const deleteBook = async (req, res) => {
    try {
        const deletedBook = await Book.findByIdAndDelete(req.params.id);

        if (!deletedBook) {
            return res.status(404).json({
                message: "Book not found"
            });
        }

        res.status(200).json({
            message: "Book deleted successfully!",
            book: deletedBook
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to delete book",
            error: error.message
        });
    }
};

module.exports = {
    addBook,
    getBooks,
    getBookById,
    updateBook,
    deleteBook
};
