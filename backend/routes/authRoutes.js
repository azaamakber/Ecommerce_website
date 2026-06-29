const express = require("express");

const router = express.Router();

const authController = require("../controllers/authController");

const {
    verifyToken
} = require("../middleware/adminMiddleware");

router.post("/register", authController.register);

router.post("/login", authController.login);

router.post(
    "/forgot-password",
    authController.forgotPassword
);

router.post(
    "/verify-otp",
    authController.verifyOTP
);

router.post(
    "/reset-password",
    authController.resetPassword
);

router.get(
    "/profile",
    verifyToken,
    authController.getProfile
);
router.put(
    "/profile",
    verifyToken,
    authController.updateProfile
);
router.put(
    "/change-password",
    verifyToken,
    authController.changePassword
);
module.exports = router;