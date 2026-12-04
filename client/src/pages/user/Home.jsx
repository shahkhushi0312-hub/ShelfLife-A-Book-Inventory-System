
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../../styles/Home.css';

function Home() {
    const navigate = useNavigate();

    // Get logged-in customer
    const [user, setUser] = useState(() => {
        try {
            return JSON.parse(localStorage.getItem("shelflifeUser"));
        } catch {
            return null;
        }
    });

    const [showMenu, setShowMenu] = useState(false);

    // Logout Function
    const handleLogout = () => {
        localStorage.removeItem("shelflifeToken");
        localStorage.removeItem("shelflifeUser");

        setUser(null);
        setShowMenu(false);

        alert("You have logged out successfully!");
        navigate("/home");
    };

    // Get first letter of customer name
    const userInitial = user?.name
        ? user.name.charAt(0).toUpperCase()
        : "U";

    return (
        <div className="home-page">

            {/* Navigation Bar */}
            <nav className="navbar navbar-expand-lg bg-white shadow-sm px-4 py-3">

                <Link className="navbar-brand fw-bold fs-3" to="/home">
                    Shel<span style={{color: '#d97845'}}>f</span>Life<span style={{ color: '#d97845' }}>.</span>
                </Link>

                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarContent"
                    aria-controls="navbarContent"
                    aria-expanded="false"
                    aria-label="Toggle navigation"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse" id="navbarContent">

                    <ul className="navbar-nav mx-auto gap-lg-3">

                        <li className="nav-item">
                            <Link className="nav-link" to="/home">
                                Home
                            </Link>
                        </li>

                        <li className="nav-item">
                            <Link className="nav-link" to="/shop">
                                Browse Books
                            </Link>
                        </li>

                        <li className="nav-item">
                            <Link className="nav-link" to="/wishlist">
                                Wishlist
                            </Link>
                        </li>

                        <li className="nav-item">
                            <Link className="nav-link" to="/cart">
                                Cart
                            </Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link" to="/contact">
                                Contact Us
                            </Link>
                        </li>

                    </ul>

                    {/* User Authentication Section */}
                    <div className="d-flex gap-2 align-items-center">

                        {!user ? (

                            <>
                                {/* Before Login */}
                                <Link
                                    to="/login"
                                    className="btn btn-outline-dark"
                                >
                                    Login
                                </Link>

                                <Link
                                    to="/register"
                                    className="btn btn-warning"
                                >
                                    Register
                                </Link>
                            </>

                        ) : (

                            <>
                                {/* After Login */}
                                <div className="position-relative">

                                    <button
                                        type="button"
                                        className="btn rounded-circle d-flex align-items-center justify-content-center fw-bold"
                                        style={{
                                            width: "45px",
                                            height: "45px",
                                            backgroundColor: "#273b55",
                                            color: "white",
                                            fontSize: "19px"
                                        }}
                                        onClick={() => setShowMenu(!showMenu)}
                                        aria-label="User account menu"
                                    >
                                        {userInitial}
                                    </button>

                                    {/* User Dropdown */}
                                    {showMenu && (

                                        <div
                                            className="dropdown-menu dropdown-menu-end show shadow border-0 p-3"
                                            style={{
                                                position: "absolute",
                                                right: 0,
                                                top: "55px",
                                                minWidth: "230px",
                                                zIndex: 1050
                                            }}
                                        >

                                            {/* Customer Information */}
                                            <div className="mb-2">

                                                <h6 className="fw-bold mb-1">
                                                    {user.name}
                                                </h6>

                                                <small className="text-muted">
                                                    {user.email}
                                                </small>

                                            </div>

                                            <hr />

                                            {/* My Profile */}
                                            <Link
                                                to="/profile"
                                                className="dropdown-item py-2"
                                                onClick={() => setShowMenu(false)}
                                                >
                                                My Profile
                                            </Link>
                                            <Link
                                                to="/my-orders"
                                                className="dropdown-item py-2"
                                                onClick={() => setShowMenu(false)}
                                            >
                                                My Orders
                                            </Link>
                                            {/* My Cart */}
                                            <Link
                                                to="/cart"
                                                className="dropdown-item py-2"
                                                onClick={() => setShowMenu(false)}
                                            >
                                                My Cart
                                            </Link>

                                            <hr />

                                            {/* Logout */}
                                            <button
                                                className="dropdown-item text-danger py-2"
                                                onClick={handleLogout}
                                            >
                                                Logout
                                            </button>

                                        </div>

                                    )}

                                </div>
                            </>

                        )}

                    </div>

                </div>
            </nav>


            {/* Hero Section */}
            <section className="container-fluid home-hero py-5 px-4">

                <div className="row align-items-center">

                    <div className="col-lg-6 py-5">

                        <p className="text-uppercase fw-semibold">
                            Welcome to ShelfLife
                        </p>

                        <h1 className="display-3 fw-bold">
                            Every Book Has a Story.
                            <br />
                            Find Yours.
                        </h1>

                        <p className="lead my-4">
                            Discover amazing books, explore new ideas,
                            and bring the joy of reading into your life.
                        </p>

                        <Link to="/shop" className="btn btn-dark btn-lg">
                            Explore Books
                        </Link>

                    </div>

                    <div className="col-lg-6 text-center">

                        <img
                            src="https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=900"
                            alt="Library filled with books"
                            className="img-fluid rounded-4 shadow"
                        />

                    </div>

                </div>

            </section>


            {/* Categories Section */}
            <section className="container-fluid px-4 px-lg-5 py-5">

                <div className="text-center mb-4">

                    <p className="text-uppercase fw-semibold">
                        Explore
                    </p>

                    <h2 className="fw-bold">
                        Browse Categories
                    </h2>

                    <p className="text-muted">
                        Find your next favourite book.
                    </p>

                </div>

                <div className="row g-3">

                    {[
                        'Fiction',
                        'Mystery',
                        'Romance',
                        'Technology',
                        'Science',
                        'Education'
                    ].map((category) => (

                        <div
                            className="col-6 col-md-4 col-lg-2"
                            key={category}
                        >

                            <Link
                                to={`/shop?category=${encodeURIComponent(category)}`}
                                className="category-card"
                            >
                                {category}
                            </Link>

                        </div>

                    ))}

                </div>

            </section>


            {/* ShelfLife Reading Inspiration */}
            <section className="container-fluid px-4 px-lg-5 py-5">

                <div
                    className="row align-items-center rounded-4 overflow-hidden"
                    style={{ backgroundColor: '#f1e8dc' }}
                >

                    <div className="col-lg-6 p-4 p-lg-5">

                        <p
                            className="text-uppercase fw-semibold"
                            style={{
                                color: '#b66b43',
                                letterSpacing: '2px'
                            }}
                        >
                            A Little Inspiration
                        </p>

                        <h2 className="display-5 fw-bold mb-4">
                            Escape into a World of Stories.
                        </h2>

                        <blockquote
                            className="fs-4 fst-italic mb-4"
                            style={{ color: '#665344' }}
                        >
                            "A book is a dream that you hold in your hands."
                        </blockquote>

                        <p className="text-muted">
                            Every page opens a new door. Discover stories,
                            gain knowledge, and let your imagination grow
                            with ShelfLife.
                        </p>

                        <Link to="/shop" className="btn btn-dark mt-2">
                            Discover Your Next Read
                        </Link>

                    </div>

                    <div className="col-lg-6 p-0">

                        <img
                            src="https://images.unsplash.com/photo-1512820790803-83ca734da794?w=1000"
                            alt="Beautiful collection of books"
                            className="img-fluid w-100"
                            style={{
                                height: '420px',
                                objectFit: 'cover'
                            }}
                        />

                    </div>

                </div>

            </section>


            {/* Why Choose ShelfLife */}
            <section className="container-fluid px-4 px-lg-5 py-5">

                <div className="text-center mb-5">

                    <p className="text-uppercase fw-semibold">
                        The ShelfLife Experience
                    </p>

                    <h2 className="fw-bold">
                        Why Choose ShelfLife?
                    </h2>

                    <p className="text-muted">
                        Making your book discovery experience simple and enjoyable.
                    </p>

                </div>

                <div className="row g-4">

                    <div className="col-md-4">

                        <div className="feature-card text-center">

                            <h4>Explore Books</h4>

                            <p>
                                Discover books across different categories
                                and interests.
                            </p>

                        </div>

                    </div>

                    <div className="col-md-4">

                        <div className="feature-card text-center">

                            <h4>Easy Discovery</h4>

                            <p>
                                Find books you love with a simple browsing
                                experience.
                            </p>

                        </div>

                    </div>

                    <div className="col-md-4">

                        <div className="feature-card text-center">

                            <h4>Your Reading Journey</h4>

                            <p>
                                Save your favourite books and keep track of
                                the stories you love.
                            </p>

                        </div>

                    </div>

                </div>

            </section>


            {/* Footer */}
            <footer className="home-footer text-center py-4">

                <h4 className="fw-bold">
                    ShelfLife.
                </h4>

                <p>
                    Reconnect with the joy of reading.
                </p>

                <p className="mb-0">
                    © 2026 ShelfLife. All rights reserved.
                </p>

            </footer>

        </div>
    );
}

export default Home;
