
import { useEffect, useState } from 'react';

function MyOrders() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchMyOrders = async () => {
            try {
                const token = localStorage.getItem('shelflifeToken');

                if (!token) {
                    setError('Please login to view your orders.');
                    return;
                }

                const response = await fetch(
                    'http://localhost:5000/api/orders/my-orders',
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(data.message || 'Failed to fetch orders.');
                }

                setOrders(data.orders || []);

            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        };

        fetchMyOrders();
    }, []);

    if (loading) {
        return (
            <div className="container text-center py-5">
                <h4>Loading your orders...</h4>
            </div>
        );
    }

    if (error) {
        return (
            <div className="container text-center py-5">
                <h4 className="text-danger">{error}</h4>
            </div>
        );
    }

    return (
        <div className="container py-5">
            <h2 className="fw-bold mb-4">My Orders</h2>

            {orders.length === 0 ? (
                <div className="text-center py-5">
                    <h4>No orders yet!</h4>
                    <p className="text-muted">
                        Your placed orders will appear here.
                    </p>
                </div>
            ) : (
                orders.map((order) => (
                    <div
                        key={order._id}
                        className="card shadow-sm mb-4 p-4"
                    >
                        <div className="d-flex justify-content-between flex-wrap gap-2">
                            <div>
                                <h5 className="fw-bold">
                                    Order #{order._id.slice(-8)}
                                </h5>

                                <p className="text-muted mb-2">
                                    Date: {new Date(order.createdAt).toLocaleDateString()}
                                </p>
                            </div>

                            <div>
                                <span className="badge bg-warning text-dark">
                                    {order.orderStatus}
                                </span>
                            </div>
                        </div>

                        <hr />

                        <h6 className="fw-bold">Ordered Books</h6>

                        {order.items.map((item, index) => (
                            <div
                                key={item._id || index}
                                className="d-flex justify-content-between mb-2"
                            >
                                <span>
                                    {item.title} × {item.quantity}
                                </span>

                                <span>
                                    ₹{item.price * item.quantity}
                                </span>
                            </div>
                        ))}

                        <hr />

                        <div className="d-flex justify-content-between">
                            <strong>Total Amount</strong>
                            <strong>₹{order.totalAmount}</strong>
                        </div>

                        <p className="mb-1 mt-3">
                            <strong>Payment:</strong> {order.paymentMethod}
                        </p>

                        <p className="mb-1">
                            <strong>Delivery Address:</strong>{' '}
                            {order.address}, {order.city} - {order.pincode}
                        </p>
                    </div>
                ))
            )}
        </div>
    );
}

export default MyOrders;
