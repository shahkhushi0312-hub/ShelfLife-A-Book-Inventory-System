import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../../styles/Reports.css";

function Reports() {
    const [orders, setOrders] = useState([]);
    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchReports = async () => {
            try {
                const token = localStorage.getItem("shelflifeToken");

                const [ordersResponse, booksResponse] = await Promise.all([
                    fetch("http://localhost:5000/api/orders", {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }),
                    fetch("http://localhost:5000/api/books")
                ]);

                const ordersData = await ordersResponse.json();
                const booksData = await booksResponse.json();

                setOrders(ordersData.orders || []);
                setBooks(booksData.books || []);

            } catch (error) {
                console.error("Failed to load reports:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchReports();
    }, []);

    const deliveredOrders = orders.filter(
        order => order.orderStatus === "Delivered"
    );

    const totalRevenue = deliveredOrders.reduce(
        (total, order) => total + Number(order.totalAmount || 0),
        0
    );

    const pendingOrders = orders.filter(
        order => order.orderStatus === "Pending"
    ).length;

    const cancelledOrders = orders.filter(
        order => order.orderStatus === "Cancelled"
    ).length;

    const lowStock = books.filter(
        book => book.stockQuantity > 0 && book.stockQuantity <= 10
    ).length;

    const outOfStock = books.filter(
        book => book.stockQuantity <= 0
    ).length;

    const getStatusClass = (status) => {
        const normalizedStatus = status.toLowerCase();

        if (normalizedStatus === "pending") return "pending";
        if (normalizedStatus === "delivered") return "delivered";
        if (normalizedStatus === "cancelled") return "cancelled";

        return "other";
    };

    const downloadReport = () => {
        const rows = [
            ["Order ID", "Customer", "Amount", "Status"],
            ...orders.map(order => [
                order._id,
                order.customerName,
                order.totalAmount,
                order.orderStatus
            ])
        ];

        // Escape CSV values correctly
        const csv = rows.map(row =>
            row.map(value =>
                `"${String(value ?? "").replaceAll('"', '""')}"`
            ).join(",")
        ).join("\n");

        const blob = new Blob(
            ["\uFEFF" + csv],
            { type: "text/csv;charset=utf-8;" }
        );

        const url = window.URL.createObjectURL(blob);

        const link = document.createElement("a");
        link.href = url;
        link.download = "ShelfLife_Sales_Report.csv";
        link.click();

        window.URL.revokeObjectURL(url);
    };

    if (loading) {
        return (
            <div className="reports-loading">
                <h2>Loading Reports...</h2>
            </div>
        );
    }

    return (
        <div className="reports-page">

            {/* SIDEBAR */}
            <aside className="reports-sidebar">

                <h2 className="reports-brand">ShelfLife</h2>

                <p className="reports-sidebar-subtitle">
                    ADMIN PANEL
                </p>

                <p className="reports-nav-heading">
                    Management
                </p>

                <nav className="reports-nav">
                    <Link to="/admin/dashboard">Dashboard</Link>
                    <Link to="/admin/books">Manage Books</Link>
                    <Link to="/admin/categories">Categories</Link>
                    <Link to="/admin/orders">Orders</Link>
                    <Link to="/admin/customers">Customers</Link>
                    <Link to="/admin/inventory">Inventory</Link>
                    <Link to="/admin/reports" className="active">Reports</Link>
                    <Link to="/admin/messages">Messages</Link>
                    <Link to="/admin/settings">Settings</Link>
                </nav>

            </aside>

            {/* MAIN CONTENT */}
            <main className="reports-main">

                <div className="reports-header">
                    <div>
                        <h1>Reports & Analytics</h1>
                        <p>
                            Overview of ShelfLife sales and inventory.
                        </p>
                    </div>

                    <button onClick={downloadReport}>
                        Download Sales Report
                    </button>
                </div>

                {/* SALES OVERVIEW */}
                <h2 className="reports-section-title">
                    Sales Overview
                </h2>

                <div className="report-cards reports-sales-cards">

                    <div className="report-card">
                        <h3>Total Orders</h3>
                        <h2>{orders.length}</h2>
                    </div>

                    <div className="report-card">
                        <h3>Delivered Orders</h3>
                        <h2>{deliveredOrders.length}</h2>
                    </div>

                    <div className="report-card">
                        <h3>Total Revenue</h3>
                        <h2>₹{totalRevenue.toLocaleString("en-IN")}</h2>
                    </div>

                    <div className="report-card">
                        <h3>Pending Orders</h3>
                        <h2>{pendingOrders}</h2>
                    </div>

                    <div className="report-card">
                        <h3>Cancelled Orders</h3>
                        <h2>{cancelledOrders}</h2>
                    </div>

                </div>

                {/* INVENTORY OVERVIEW */}
                <h2 className="reports-section-title">
                    Inventory Overview
                </h2>

                <div className="report-cards reports-inventory-cards">

                    <div className="report-card">
                        <h3>Total Books</h3>
                        <h2>{books.length}</h2>
                    </div>

                    <div className="report-card">
                        <h3>Low Stock Books</h3>
                        <h2>{lowStock}</h2>
                    </div>

                    <div className="report-card">
                        <h3>Out of Stock Books</h3>
                        <h2>{outOfStock}</h2>
                    </div>

                </div>

                {/* RECENT ORDERS */}
                <h2 className="reports-section-title">
                    Recent Orders
                </h2>

                <div className="reports-table">

                    <table>

                        <thead>
                            <tr>
                                <th>Customer</th>
                                <th>Amount</th>
                                <th>Status</th>
                            </tr>
                        </thead>

                        <tbody>
                            {orders.length === 0 ? (
                                <tr>
                                    <td colSpan="3" className="reports-empty">
                                        No orders available.
                                    </td>
                                </tr>
                            ) : (
                                orders.slice(0, 5).map(order => (
                                    <tr key={order._id}>
                                        <td>{order.customerName}</td>
                                        <td>
                                            ₹{Number(order.totalAmount || 0).toLocaleString("en-IN")}
                                        </td>
                                        <td>
                                            <span className={`report-status ${
                                                getStatusClass(order.orderStatus)
                                            }`}>
                                                {order.orderStatus}
                                            </span>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>

                    </table>

                </div>

            </main>

        </div>
    );
}

export default Reports;