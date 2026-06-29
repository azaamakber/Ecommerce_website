const db = require("../config/db");

// Dashboard Statistics
exports.getDashboard = async (req, res) => {

    try {

        // Total Users
        const users = await db.query(
            "SELECT COUNT(*) FROM users"
        );

        // Total Products
        const products = await db.query(
            "SELECT COUNT(*) FROM products"
        );

        // Total Orders
        const orders = await db.query(
            "SELECT COUNT(*) FROM orders"
        );

        // Total Revenue
        const revenue = await db.query(
            "SELECT COALESCE(SUM(total_amount),0) AS total FROM orders"
        );

        res.json({

            totalUsers: Number(users.rows[0].count),

            totalProducts: Number(products.rows[0].count),

            totalOrders: Number(orders.rows[0].count),

            totalRevenue: Number(revenue.rows[0].total)

        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: error.message
        });

    }

};