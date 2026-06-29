const db = require("../config/db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const transporter = require("../config/email");

// Register User
exports.register = async (req, res) => {
    try {

        const {
            full_name,
            email,
            password,
            phone
        } = req.body;

        // Check existing user
        const existingUser = await db.query(
            "SELECT * FROM users WHERE email=$1",
            [email]
        );

        if (existingUser.rows.length > 0) {
            return res.status(400).json({
                message: "Email already exists"
            });
        }

        // Encrypt password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Save user
        const result = await db.query(
            `INSERT INTO users
            (full_name,email,password,phone)
            VALUES($1,$2,$3,$4)
            RETURNING id,full_name,email,phone,role`,
            [
                full_name,
                email,
                hashedPassword,
                phone
            ]
        );

        res.status(201).json({
            message: "Registration Successful",
            user: result.rows[0]
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: error.message
        });

    }
};

// Login User
exports.login = async (req, res) => {

    try {

        console.log("BODY:", req.body);

        const { email, password } = req.body;

        const user = await db.query(
            "SELECT * FROM users WHERE email=$1",
            [email]
        );

        console.log("USER:", user.rows);

        if (user.rows.length === 0) {

            return res.status(400).json({
                message: "User Not Found"
            });

        }

        console.log("DATABASE PASSWORD:", user.rows[0].password);
        console.log("ENTERED PASSWORD:", password);

        const validPassword = await bcrypt.compare(
            password,
            user.rows[0].password
        );

        console.log("PASSWORD MATCH:", validPassword);

        if (!validPassword) {

            return res.status(400).json({
                message: "Invalid Email or Password"
            });

        }

        const token = jwt.sign(
            {
                id: user.rows[0].id,
                role: user.rows[0].role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "7d"
            }
        );

        res.json({

            message: "Login Successful",

            token,

            user: {

                id: user.rows[0].id,
                full_name: user.rows[0].full_name,
                email: user.rows[0].email,
                phone: user.rows[0].phone,
                role: user.rows[0].role

            }

        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: error.message
        });

    }

};
// Get User Profile
exports.getProfile = async (req, res) => {

    try {

        const result = await db.query(

            `SELECT
                id,
                full_name,
                email,
                phone,
                role
             FROM users
             WHERE id = $1`,

            [req.user.id]

        );

        if (result.rows.length === 0) {

            return res.status(404).json({
                message: "User Not Found"
            });

        }

        res.status(200).json(result.rows[0]);

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: error.message
        });

    }

};
// Update User Profile
exports.updateProfile = async (req, res) => {

    try {

        const {
            full_name,
            phone
        } = req.body;

        await db.query(

            `UPDATE users
             SET
                full_name = $1,
                phone = $2
             WHERE id = $3`,

            [
                full_name,
                phone,
                req.user.id
            ]

        );

        const updatedUser = await db.query(

            `SELECT
                id,
                full_name,
                email,
                phone,
                role
             FROM users
             WHERE id = $1`,

            [req.user.id]

        );

        res.json({

            message: "Profile Updated Successfully",

            user: updatedUser.rows[0]

        });

    } catch (error) {

        console.log(error);

        res.status(500).json({

            message: error.message

        });

    }

};
// Change Password
exports.changePassword = async (req, res) => {

    try {

        const {
            oldPassword,
            newPassword
        } = req.body;

        const user = await db.query(
            "SELECT * FROM users WHERE id = $1",
            [req.user.id]
        );

        if (user.rows.length === 0) {
            return res.status(404).json({
                message: "User Not Found"
            });
        }

        const validPassword = await bcrypt.compare(
            oldPassword,
            user.rows[0].password
        );

        if (!validPassword) {
            return res.status(400).json({
                message: "Old Password is Incorrect"
            });
        }

        const hashedPassword = await bcrypt.hash(newPassword, 10);

        await db.query(
            "UPDATE users SET password = $1 WHERE id = $2",
            [hashedPassword, req.user.id]
        );

        res.json({
            message: "Password Changed Successfully"
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: error.message
        });

    }

};

exports.forgotPassword = async (req, res) => {

    try {

        const { email } = req.body;

        const user = await db.query(

            "SELECT * FROM users WHERE email=$1",

            [email]

        );

        if (user.rows.length === 0) {

            return res.status(404).json({

                message: "Email Not Found"

            });

        }

        const otp = Math.floor(
            100000 + Math.random() * 900000
        ).toString();

        const expiry = new Date(
            Date.now() + 10 * 60 * 1000
        );

        await db.query(

            "DELETE FROM password_otps WHERE email=$1",

            [email]

        );

        await db.query(

            `INSERT INTO password_otps
            (email,otp,expires_at)
            VALUES($1,$2,$3)`,

            [
                email,
                otp,
                expiry
            ]

        );

        await transporter.sendMail({

            from: process.env.EMAIL_USER,

            to: email,

            subject: "Password Reset OTP",

            text: `Your OTP is ${otp}`

        });

        res.json({

            message: "OTP Sent Successfully"

        });

    } catch (error) {

        console.log(error);

        res.status(500).json({

            message: error.message

        });

    }

};

exports.verifyOTP = async (req, res) => {

    try {

        const { email, otp } = req.body;

        const result = await db.query(

            `SELECT *
             FROM password_otps
             WHERE email=$1
             AND otp=$2
             AND expires_at>CURRENT_TIMESTAMP`,

            [
                email,
                otp
            ]

        );

        if (result.rows.length === 0) {

            return res.status(400).json({

                message: "Invalid or Expired OTP"

            });

        }

        res.json({

            message: "OTP Verified"

        });

    } catch (error) {

        console.log(error);

        res.status(500).json({

            message: error.message

        });

    }

};

exports.resetPassword = async (req, res) => {

    try {

        const {

            email,

            otp,

            new_password

        } = req.body;

        const result = await db.query(

            `SELECT *
             FROM password_otps
             WHERE email=$1
             AND otp=$2
             AND expires_at>CURRENT_TIMESTAMP`,

            [
                email,
                otp
            ]

        );

        if (result.rows.length === 0) {

            return res.status(400).json({

                message: "Invalid OTP"

            });

        }

        const hashed = await bcrypt.hash(

            new_password,

            10

        );

        await db.query(

            `UPDATE users
             SET password=$1
             WHERE email=$2`,

            [
                hashed,
                email
            ]

        );

        await db.query(

            "DELETE FROM password_otps WHERE email=$1",

            [email]

        );

        res.json({

            message: "Password Updated Successfully"

        });

    } catch (error) {

        console.log(error);

        res.status(500).json({

            message: error.message

        });

    }

};