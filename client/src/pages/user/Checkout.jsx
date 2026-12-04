
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getCart } from '../../utils/cart';

function Checkout() {
    const navigate = useNavigate();

    const [cart, setCart] = useState(() => getCart());

    const [customer, setCustomer] = useState({
        name: '',
        phone: '',
        address: '',
        city: '',
        pincode: ''
    });

    const [loading, setLoading] = useState(false);

    // Calculate total amount
    const totalAmount = cart.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    // Handle input changes
    const handleChange = (e) => {
        setCustomer({
            ...customer,
            [e.target.name]: e.target.value
        });
    };

    // Place order
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (loading) return;
        const token = localStorage.getItem('shelflifeToken');
        if (!token) {
            alert('Please login before placing an order.');
            navigate('/login');
            return;
        }

        if (cart.length === 0) {
            alert('Your cart is empty!');
            return;
        }

        setLoading(true);

        try {
            const orderData = {
                customerName: customer.name.trim(),
                phone: customer.phone.trim(),
                address: customer.address.trim(),
                city: customer.city.trim(),
                pincode: customer.pincode.trim(),

                items: cart.map((item) => ({
                    bookId: item._id,
                    title: item.title,
                    quantity: item.quantity
                })),

                totalAmount
            };

            console.log('Sending order:', orderData);

            const response = await fetch(
                'http://localhost:5000/api/orders/place',
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    },
                    body: JSON.stringify(orderData)
                }
            );

            const responseText = await response.text();

            console.log('Response Status:', response.status);
            console.log('Response Body:', responseText);

            let data;

            try {
                data = JSON.parse(responseText);
            } catch (parseError) {
                console.error('JSON Parsing Error:', parseError);
                alert('Invalid server response. Check browser Console and backend terminal.');
                return;
            }

            if (!response.ok) {
                alert(data.message || 'Order placement failed!');
                return;
            }

            // Clear cart after successful order
            const savedUser = JSON.parse(
                localStorage.getItem('shelflifeUser') || '{}'
            );

            const userId = savedUser._id || savedUser.id;

            if (userId) {
                localStorage.removeItem(`shelflifeCart_${userId}`);
            }

            setCart([]);

            alert('Congratulations! Your order has been placed successfully.');

            navigate('/home');

        } catch (error) {
            console.error('Order Error:', error);

            alert(
                'Unable to connect to the server. Please check your backend.'
            );

        } finally {
            setLoading(false);
        }
    };

    // Empty cart
    if (cart.length === 0) {
        return (
            <div className="container text-center py-5">
                <h2>Your Cart is Empty!</h2>

                <p className="text-muted">
                    Add some books before proceeding to checkout.
                </p>

                <Link to="/shop" className="btn btn-dark mt-3">
                    Explore Books
                </Link>
            </div>
        );
    }

    return (
        <div className="container py-5">

            {/* Header */}
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2 className="fw-bold">Checkout</h2>

                <Link to="/cart" className="btn btn-outline-dark">
                    Back to Cart
                </Link>
            </div>

            <div className="row g-4">

                {/* Customer Details */}
                <div className="col-lg-7">

                    <div className="card p-4 shadow-sm">

                        <h4 className="fw-bold mb-4">
                            Delivery Details
                        </h4>

                        <form onSubmit={handleSubmit}>

                            <label className="form-label">
                                Full Name
                            </label>

                            <input
                                type="text"
                                className="form-control mb-3"
                                name="name"
                                value={customer.name}
                                onChange={handleChange}
                                placeholder="Enter your full name"
                                required
                            />

                            <label className="form-label">
                                Mobile Number
                            </label>

                            <input
                                type="tel"
                                className="form-control mb-3"
                                name="phone"
                                value={customer.phone}
                                onChange={handleChange}
                                placeholder="Enter 10-digit mobile number"
                                pattern="[0-9]{10}"
                                maxLength="10"
                                required
                            />

                            <label className="form-label">
                                Full Address
                            </label>

                            <textarea
                                className="form-control mb-3"
                                name="address"
                                rows="3"
                                value={customer.address}
                                onChange={handleChange}
                                placeholder="House number, street, area"
                                required
                            />

                            <label className="form-label">
                                City
                            </label>

                            <input
                                type="text"
                                className="form-control mb-3"
                                name="city"
                                value={customer.city}
                                onChange={handleChange}
                                placeholder="Enter your city"
                                required
                            />

                            <label className="form-label">
                                PIN Code
                            </label>

                            <input
                                type="text"
                                className="form-control mb-3"
                                name="pincode"
                                value={customer.pincode}
                                onChange={handleChange}
                                placeholder="Enter 6-digit PIN code"
                                pattern="[0-9]{6}"
                                maxLength="6"
                                required
                            />

                            {/* Payment Method */}
                            <h5 className="fw-bold mt-4 mb-3">
                                Payment Method
                            </h5>

                            <div className="border rounded p-3 mb-4">
                                <label className="d-flex align-items-center gap-2">
                                    <input
                                        type="radio"
                                        name="paymentMethod"
                                        value="Cash on Delivery"
                                        checked
                                        readOnly
                                    />

                                    <span>
                                        Cash on Delivery
                                    </span>
                                </label>
                            </div>

                            {/* Place Order */}
                            <button
                                type="submit"
                                className="btn btn-dark btn-lg w-100"
                                disabled={loading}
                            >
                                {loading
                                    ? 'Placing Order...'
                                    : 'Place Order'}
                            </button>

                        </form>
                    </div>
                </div>

                {/* Order Summary */}
                <div className="col-lg-5">

                    <div className="card p-4 shadow-sm">

                        <h4 className="fw-bold mb-4">
                            Order Summary
                        </h4>

                        {cart.map((item) => (

                            <div
                                key={item._id}
                                className="d-flex justify-content-between align-items-center mb-3"
                            >
                                <div>
                                    <h6 className="mb-1">
                                        {item.title}
                                    </h6>

                                    <small className="text-muted">
                                        Quantity: {item.quantity}
                                    </small>
                                </div>

                                <span className="fw-semibold">
                                    ₹{item.price * item.quantity}
                                </span>

                            </div>

                        ))}

                        <hr />

                        <div className="d-flex justify-content-between mb-3">
                            <span>Subtotal</span>
                            <span>₹{totalAmount}</span>
                        </div>

                        <div className="d-flex justify-content-between mb-3">
                            <span>Delivery</span>
                            <span className="text-success">Free</span>
                        </div>

                        <hr />

                        <div className="d-flex justify-content-between">
                            <h5 className="fw-bold">
                                Total Amount
                            </h5>

                            <h5 className="fw-bold" style={{ color: '#a65f3c' }}>
                                ₹{totalAmount}
                            </h5>
                        </div>

                        <p className="text-success mt-3 mb-0">
                            Free Delivery on your order!
                        </p>

                    </div>
                </div>

            </div>

        </div>
    );
}

export default Checkout;
