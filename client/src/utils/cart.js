
// Get the logged-in customer's unique ID
const getUserId = () => {
    const user = JSON.parse(localStorage.getItem("shelflifeUser"));

    return user?.id || user?._id || null;
};

// Generate a separate cart key for each customer
const getCartKey = () => {
    const userId = getUserId();

    if (!userId) {
        return null;
    }

    return `shelflifeCart_${userId}`;
};

// Get cart items
export const getCart = () => {
    const CART_KEY = getCartKey();

    if (!CART_KEY) return [];

    const cart = localStorage.getItem(CART_KEY);

    return cart ? JSON.parse(cart) : [];
};

// Save cart items
export const saveCart = (cart) => {
    const CART_KEY = getCartKey();

    if (!CART_KEY) return;

    localStorage.setItem(CART_KEY, JSON.stringify(cart));
};

// Add a book to cart
export const addToCart = (book, quantity) => {
    const cart = getCart();

    const existingBook = cart.find(
        (item) => item._id === book._id
    );

    if (existingBook) {
        existingBook.quantity += quantity;
    } else {
        cart.push({
            ...book,
            quantity
        });
    }

    saveCart(cart);
};
