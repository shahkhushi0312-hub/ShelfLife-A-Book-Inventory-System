
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Register from './pages/user/Register';
import Login from './pages/user/Login';

import AdminDashboard from './pages/admin/AdminDashboard';
import ManageBooks from './pages/admin/ManageBooks';
import AdminOrders from './pages/admin/AdminOrders';
import AdminCustomers from './pages/admin/AdminCustomers';
import AdminMessages from './pages/admin/AdminMessages';
import AdminSettings from './pages/admin/AdminSettings';
import Inventory from './pages/admin/Inventory';
import Categories from './pages/admin/Categories';
import Reports from './pages/admin/Reports';
import Home from './pages/user/Home';
import BrowseBooks from './pages/user/BrowseBooks';
import BookDetails from './pages/user/BookDetails';
import Cart from './pages/user/Cart';
import Checkout from './pages/user/Checkout';
import Profile from './pages/user/Profile';
import MyOrders from './pages/user/MyOrders';
import ContactUs from './pages/user/ContactUs';


function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Login />} />

                {/* Admin Pages */}
                <Route path="/admin/dashboard" element={<AdminDashboard />} />
                <Route path="/admin/books" element={<ManageBooks />} />
                <Route path="/admin/orders" element={<AdminOrders />} />
                <Route path="/admin/customers" element={<AdminCustomers />} />
                <Route path="/admin/inventory" element={<Inventory />} />
                <Route path="/admin/reports" element={<Reports />} />
                <Route path="/admin/messages" element={<AdminMessages />} />
                <Route path="/admin/settings" element={<AdminSettings />} />
                <Route path="/admin/categories" element={<Categories />} />
                
                {/* Customer Pages */}
                <Route path="/home" element={<Home />} />
                <Route path="/shop" element={<BrowseBooks />} />
                <Route path="/book/:id" element={<BookDetails />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/checkout" element={<Checkout />} />
                <Route path="/register" element={<Register />} />
                <Route path="/login" element={<Login />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/my-orders" element={<MyOrders />} />
                <Route path="/contact" element={<ContactUs />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
