import { useEffect, useState } from 'react';
import '../../styles/AdminOrders.css';

function AdminOrders() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    // Fetch all orders
    const fetchOrders = async () => {
        try {
            const token = localStorage.getItem('shelflifeToken');

            if (!token) {
                throw new Error('Please login first.');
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
    const handleStatusChange = async (orderId, newStatus) => {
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
                        orderStatus: newStatus
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Status update failed');
            }

            alert('Order status updated successfully!');
            await fetchOrders();

        } catch (error) {
            console.error('Update Error:', error);
            alert(error.message);
        }
    };

    // Loading screen
    if (loading) {
        return (
            <div className="orders-loading">
                Loading Orders...
            </div>
        );
    }

    return (
        <div className="admin-orders-page">

            {/* Sidebar */}
            <aside className="orders-sidebar">
                <h2 className="orders-brand">
                    ShelfLife<span>.</span>
                </h2>

                <p className="orders-subtitle">
                    BOOK INVENTORY SYSTEM
                </p>

                <p className="orders-nav-heading">MAIN MENU</p>

                <nav className="orders-nav">
                    <a href="/admin/dashboard">▦ Dashboard</a>
                    <a href="/admin/books">▤ Books</a>
                    <a href="/admin/categories">▧ Categories</a>
                    <a href="/admin/orders" className="active">▣ Orders</a>
                    <a href="/admin/customers">♙ Customers</a>

                    <p className="orders-nav-heading">MANAGEMENT</p>

                    <a href="/admin/inventory">▥ Inventory</a>
                    <a href="/admin/reports">▤ Reports</a>
                    <a href="/admin/messages">✉ Messages</a>
                    <a href="/admin/settings">⚙ Settings</a>
                </nav>
            </aside>

            {/* Main Content */}
            <main className="orders-main">

                {/* Header */}
                <div className="orders-topbar">
                    <div>
                        <h1 className="orders-page-title">
                            Manage Orders
                        </h1>

                        <p className="orders-page-subtitle">
                            View, track and manage customer orders.
                        </p>
                    </div>

                    <button
                        className="orders-refresh-button"
                        onClick={() => {
                            setLoading(true);
                            fetchOrders();
                        }}
                    >
                        ↻ Refresh Orders
                    </button>
                </div>

                {/* Order Statistics */}
                <div className="orders-summary-card">
                    <p className="orders-summary-label">
                        Total Orders
                    </p>

                    <h2 className="orders-summary-value">
                        {orders.length}
                    </h2>
                </div>

                {/* Orders Table */}
                {orders.length === 0 ? (
                    <div className="orders-empty-state">
                        No orders found.
                    </div>
                ) : (
                    <div className="orders-table-card">
                        <div className="orders-table-wrapper">

                            <table className="orders-table">
                                <thead>
                                    <tr>
                                        <th>Order ID</th>
                                        <th>Customer Details</th>
                                        <th>Delivery Address</th>
                                        <th>Books Ordered</th>
                                        <th>Total Amount</th>
                                        <th>Payment</th>
                                        <th>Order Date</th>
                                        <th>Status</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {orders.map((order) => (
                                        <tr key={order._id}>

                                            {/* Order ID */}
                                            <td className="orders-id">
                                                {order._id.slice(-8)}
                                            </td>

                                            {/* Customer */}
                                            <td>
                                                <div className="orders-customer-name">
                                                    {order.customerName}
                                                </div>

                                                <span className="orders-muted">
                                                    {order.phone}
                                                </span>
                                            </td>

                                            {/* Address */}
                                            <td>
                                                {order.address}, {order.city}
                                                <br />

                                                <span className="orders-muted">
                                                    PIN: {order.pincode}
                                                </span>
                                            </td>

                                            {/* Books */}
                                            <td>
                                                {order.items.map((item, index) => (
                                                    <div
                                                        key={item._id || index}
                                                        className="orders-book-item"
                                                    >
                                                        <div>
                                                            {item.title}
                                                        </div>

                                                        <span className="orders-muted">
                                                            Qty: {item.quantity} × ₹{item.price}
                                                        </span>
                                                    </div>
                                                ))}
                                            </td>

                                            {/* Total */}
                                            <td className="orders-total">
                                                ₹{order.totalAmount}
                                            </td>

                                            {/* Payment */}
                                            <td>
                                                {order.paymentMethod}
                                            </td>

                                            {/* Date */}
                                            <td>
                                                {new Date(order.createdAt).toLocaleDateString()}
                                            </td>

                                            {/* Status */}
                                            <td>
                                                <select
                                                    className="orders-status-select"
                                                    value={order.orderStatus}
                                                    disabled={
                                                        order.orderStatus === "Delivered" ||
                                                        order.orderStatus === "Cancelled"
                                                    }
                                                    onChange={(e) =>
                                                        handleStatusChange(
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
                    </div>
                )}

            </main>
        </div>
    );
}

export default AdminOrders;
