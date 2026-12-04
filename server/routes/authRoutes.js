const express = require("express");
const router = express.Router();

const {
    registerUser,
    loginUser,
    getMyProfile,
    updateMyProfile,
    getCustomerCount,
    getAllCustomers,
    changePassword
} = require("../controllers/authController");

const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");

// Public routes
router.post("/register", registerUser);
router.post("/login", loginUser);

// Protected profile routes
router.get("/me", authMiddleware, getMyProfile);
router.put("/profile", authMiddleware, updateMyProfile);
router.get(
    "/customers/count",
    authMiddleware,
    adminMiddleware,
    getCustomerCount
);
router.get(
    "/customers",
    authMiddleware,
    adminMiddleware,
    getAllCustomers
);
router.put(
    "/change-password",
    authMiddleware,
    changePassword
);

module.exports = router;
