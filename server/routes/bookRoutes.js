
const express = require("express");
const router = express.Router();

const {
    addBook,
    getBooks,
    getBookById,
    updateBook,
    deleteBook
} = require("../controllers/bookController");

// Add a book
router.post("/add", addBook);

// Get all books
router.get("/", getBooks);

// Get a single book by ID
router.get("/:id", getBookById);

// Update a book
router.put("/:id", updateBook);

// Delete a book
router.delete("/:id", deleteBook);

module.exports = router;
