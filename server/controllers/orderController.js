
const Order = require("../models/Order");
const Book = require("../models/Book");

// Place a new order
const placeOrder = async (req, res) => {
    try {
        const {
            customerName,
            phone,
            address,
            city,
            pincode,
            items,
            totalAmount     
        } = req.body;

        // Check required details
        if (
            !customerName || !phone || !address ||
            !city || !pincode || !items || items.length === 0
        ) {
            return res.status(400).json({
                message: "Please provide all required details."
            });
        }

        // Validate books and stock
        const booksToUpdate = [];

        for (const item of items) {
            const book = await Book.findById(item.bookId);

            if (!book) {
                return res.status(404).json({
                    message: `Book not found: ${item.title}`
                });
            }

            if (
                !Number.isInteger(item.quantity) ||
                item.quantity <= 0 ||
                book.stockQuantity < item.quantity
            ) {
                return res.status(400).json({
                    message: `Insufficient stock for ${book.title}`
                });
            }

            booksToUpdate.push({ book, quantity: item.quantity });
        }

        // Calculate total using database prices
        const calculatedTotal = booksToUpdate.reduce(
            (total, entry) =>
                total + entry.book.price * entry.quantity,
            0
        );

        // Reduce book stock
        for (const entry of booksToUpdate) {
            entry.book.stockQuantity -= entry.quantity;
            await entry.book.save();
        }

        // Create order
        const order = await Order.create({
            user: req.user.id,
            customerName,
            phone,
            address,
            city,
            pincode,
            items: booksToUpdate.map(entry => ({
                bookId: entry.book._id,
                title: entry.book.title,
                price: entry.book.price,
                quantity: entry.quantity
            })),
            totalAmount: calculatedTotal,
            paymentMethod: "Cash on Delivery"
        });

        res.status(201).json({
            message: "Order placed successfully!",
            order
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to place order",
            error: error.message
        });
    }
};

// Get all orders
const getOrders = async (req, res) => {
    try {
        const orders = await Order.find().sort({ createdAt: -1 });

        res.status(200).json({
            message: "Orders fetched successfully",
            orders
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch orders",
            error: error.message
        });
    }
};

// Get orders of the currently logged-in customer
const getMyOrders = async (req, res) => {
    try {
        const orders = await Order.find({
            user: req.user.id
        }).sort({ createdAt: -1 });

        res.status(200).json({
            message: "Your orders fetched successfully",
            orders
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch your orders",
            error: error.message
        });
    }
};

// Update order status
const updateOrderStatus = async (req, res) => {
    try {
        const { orderStatus } = req.body;

        const allowedStatuses = [
            "Pending",
            "Processing",
            "Shipped",
            "Delivered",
            "Cancelled"
        ];

        if (!allowedStatuses.includes(orderStatus)) {
            return res.status(400).json({
                message: "Invalid order status"
            });
        }

        // Find the order first
        const order = await Order.findById(req.params.id);

        if (!order) {
            return res.status(404).json({
                message: "Order not found"
            });
        }

        // Prevent changes to completed or cancelled orders
        if (
            order.orderStatus === "Delivered" ||
            order.orderStatus === "Cancelled"
        ) {
            return res.status(400).json({
                message: `This order is already ${order.orderStatus}. Its status cannot be changed.`
            });
        }

        // Update and save
        order.orderStatus = orderStatus;
        await order.save();

        res.status(200).json({
            message: "Order status updated successfully",
            order
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to update order status",
            error: error.message
        });
    }
};


module.exports = {
    placeOrder,
    getOrders,
    getMyOrders,
    updateOrderStatus
};
