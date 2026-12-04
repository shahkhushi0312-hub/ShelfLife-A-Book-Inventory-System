
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

function ManageOrders() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    // Fetch all orders
    const fetchOrders = async () => {
        try {
            const token = localStorage.getItem('shelflifeToken');

            if (!token) {
                throw new Error('Please login as admin first.');
            }

            const response = await fetch(
                'http://localhost:5000/api/orders',
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Failed to fetch orders');
            }

            setOrders(data.orders || []);

        } catch (error) {
            console.error('Orders Error:', error);
            alert(error.message);
        } finally {
            setLoading(false);
        }
    };

   useEffect(() => {
    const loadOrders = async () => {
        await fetchOrders();
    };

    loadOrders();
}, []);

    // Update order status
    const updateStatus = async (orderId, status) => {
        try {
            const token = localStorage.getItem('shelflifeToken');

            const response = await fetch(
                `http://localhost:5000/api/orders/${orderId}/status`,
                {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json',
                        Authorization: `Bearer ${token}`
                    },
                    body: JSON.stringify({
                        orderStatus: status
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Status update failed');
            }

            alert('Order status updated successfully!');
            fetchOrders();

        } catch (error) {
            console.error('Update Error:', error);
            alert(error.message);
        }
    };

    if (loading) {
        return (
            <div className="container py-5">
                Loading orders...
            </div>
        );
    }

    return (
        <div className="container-fluid py-4">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h2 className="fw-bold">Manage Orders</h2>
                    <p className="text-muted">
                        View and manage customer orders.
                    </p>
                </div>

                <Link to="/" className="btn btn-outline-dark">
                    Back to Dashboard
                </Link>
            </div>

            <div className="card shadow-sm p-3">
                <h5 className="fw-bold mb-3">
                    All Orders ({orders.length})
                </h5>

                {orders.length === 0 ? (
                    <p className="text-center py-4">
                        No orders found.
                    </p>
                ) : (
                    <div className="table-responsive">
                        <table className="table table-hover align-middle">
                            <thead className="table-light">
                                <tr>
                                    <th>Order ID</th>
                                    <th>Customer</th>
                                    <th>Phone</th>
                                    <th>Books</th>
                                    <th>Total</th>
                                    <th>Payment</th>
                                    <th>Status</th>
                                    <th>Update Status</th>
                                </tr>
                            </thead>

                            <tbody>
                                {orders.map((order) => (
                                    <tr key={order._id}>
                                        <td>
                                            {order._id.slice(-6).toUpperCase()}
                                        </td>

                                        <td>
                                            <strong>{order.customerName}</strong>
                                            <br />
                                            <small className="text-muted">
                                                {order.city}
                                            </small>
                                        </td>

                                        <td>{order.phone}</td>

                                        <td>
                                            {order.items?.map((item, index) => (
                                                <div key={index}>
                                                    {item.title} × {item.quantity}
                                                </div>
                                            ))}
                                        </td>

                                        <td>₹{order.totalAmount}</td>

                                        <td>{order.paymentMethod}</td>

                                        <td>
                                            <span className="badge bg-warning text-dark">
                                                {order.orderStatus}
                                            </span>
                                        </td>

                                        <td>
                                            <select
                                                className="form-select form-select-sm"
                                                value={order.orderStatus}
                                                onChange={(e) =>
                                                    updateStatus(
                                                        order._id,
                                                        e.target.value
                                                    )
                                                }
                                            >
                                                <option value="Pending">Pending</option>
                                                <option value="Processing">Processing</option>
                                                <option value="Shipped">Shipped</option>
                                                <option value="Delivered">Delivered</option>
                                                <option value="Cancelled">Cancelled</option>
                                            </select>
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

export default ManageOrders;
