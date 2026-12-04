
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getCart, saveCart } from '../../utils/cart';
import '../../styles/Cart.css';

function Cart() {
    const [cart, setCart] = useState(() => getCart());
    const navigate = useNavigate();

    // Update book quantity
    const updateQuantity = (id, newQuantity) => {
        const updatedCart = cart.map((item) =>
            item._id === id
                ? { ...item, quantity: newQuantity }
                : item
        );

        setCart(updatedCart);
        saveCart(updatedCart);
    };

    // Remove book from cart
    const removeBook = (id) => {
        const updatedCart = cart.filter(
            (item) => item._id !== id
        );

        setCart(updatedCart);
        saveCart(updatedCart);
    };

    // Calculate total amount
    const totalAmount = cart.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    // Calculate total items
    const totalItems = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    return (
        <div className="cart-page">

            {/* Navbar */}
            <nav className="navbar bg-white shadow-sm px-4 py-3">
                <Link className="navbar-brand fw-bold fs-3" to="/home">
                    ShelfLife<span style={{ color: '#d97845' }}>.</span>
                </Link>

                <Link to="/shop" className="btn btn-outline-dark">
                    Continue Shopping
                </Link>
            </nav>

            {/* Cart Heading */}
            <section className="cart-heading text-center">
                <p className="text-uppercase fw-semibold">
                    Your Shopping Bag
                </p>

                <h1>My Cart</h1>

                <p>
                    Review your selected books before checkout.
                </p>
            </section>

            <div className="container py-5">

                {cart.length === 0 ? (
                    <div className="empty-cart text-center py-5">
                        <div className="fs-1 mb-3">🛒</div>

                        <h3>Your Cart is Empty</h3>

                        <p className="text-muted">
                            Looks like you haven't added any books yet.
                        </p>

                        <Link to="/shop" className="btn btn-dark mt-3">
                            Explore Books
                        </Link>
                    </div>
                ) : (
                    <div className="row g-4">

                        {/* Cart Items */}
                        <div className="col-lg-8">

                            <h4 className="fw-bold mb-4">
                                Your Books ({totalItems})
                            </h4>

                            {cart.map((item) => (
                                <div className="cart-item mb-3" key={item._id}>

                                    <img
                                        src={
                                            item.coverImage ||
                                            'https://placehold.co/400x550?text=No+Book+Cover'
                                        }
                                        alt={item.title}
                                        className="cart-book-image"
                                    />

                                    <div className="cart-book-info">

                                        <h5>{item.title}</h5>

                                        <p className="text-muted">
                                            By {item.author}
                                        </p>

                                        <h5 className="cart-price">
                                            ₹{item.price}
                                        </h5>

                                        {/* Quantity Controls */}
                                        <div className="d-flex align-items-center gap-2 mt-3">

                                            <button
                                                className="quantity-btn"
                                                disabled={item.quantity <= 1}
                                                onClick={() =>
                                                    updateQuantity(
                                                        item._id,
                                                        item.quantity - 1
                                                    )
                                                }
                                            >
                                                -
                                            </button>

                                            <span className="fw-bold">
                                                {item.quantity}
                                            </span>

                                            <button
                                                className="quantity-btn"
                                                disabled={
                                                    item.quantity >= item.stockQuantity
                                                }
                                                onClick={() =>
                                                    updateQuantity(
                                                        item._id,
                                                        item.quantity + 1
                                                    )
                                                }
                                            >
                                                +
                                            </button>

                                        </div>

                                        {/* Remove Book */}
                                        <button
                                            className="remove-book-btn mt-3"
                                            onClick={() => removeBook(item._id)}
                                        >
                                            Remove
                                        </button>

                                    </div>

                                    {/* Item Total */}
                                    <div className="cart-item-total">
                                        ₹{item.price * item.quantity}
                                    </div>

                                </div>
                            ))}

                        </div>

                        {/* Order Summary */}
                        <div className="col-lg-4">

                            <div className="cart-summary">

                                <h4 className="fw-bold mb-4">
                                    Order Summary
                                </h4>

                                <div className="d-flex justify-content-between mb-3">
                                    <span>Total Items</span>
                                    <span>{totalItems}</span>
                                </div>

                                <div className="d-flex justify-content-between mb-3">
                                    <span>Subtotal</span>
                                    <span>₹{totalAmount}</span>
                                </div>

                                <div className="d-flex justify-content-between mb-3">
                                    <span>Delivery</span>
                                    <span className="text-success">Free</span>
                                </div>

                                <hr />

                                <div className="d-flex justify-content-between mb-4">
                                    <h5 className="fw-bold">Total</h5>

                                    <h5 className="fw-bold cart-price">
                                        ₹{totalAmount}
                                    </h5>
                                </div>

                                <button
                                    className="btn btn-dark w-100 btn-lg"
                                    onClick={() => navigate('/checkout')}
                                >
                                    Proceed to Checkout
                                </button>

                            </div>

                        </div>

                    </div>
                )}

            </div>

            {/* Footer */}
            <footer className="home-footer text-center py-4">

                <h4 className="fw-bold">ShelfLife.</h4>

                <p>Reconnect with the joy of reading.</p>

                <p className="mb-0">
                    © 2026 ShelfLife. All rights reserved.
                </p>

            </footer>

        </div>
    );
}

export default Cart;
