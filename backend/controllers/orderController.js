const db = require("../config/db");

// ===============================
// Place Order
// ===============================
exports.placeOrder = async (req, res) => {

    try {

        const user_id = req.user.id;

        const {
            total_amount,
            shipping_address,
            payment_method,
            items
        } = req.body;

        // Create Order
        const order = await db.query(

            `INSERT INTO orders
            (user_id,total_amount,shipping_address,payment_method,status)
            VALUES($1,$2,$3,$4,'Pending')
            RETURNING *`,

            [
                user_id,
                total_amount,
                shipping_address,
                payment_method
            ]

        );

        const order_id = order.rows[0].id;

        // Save Order Items
        for (const item of items) {

            await db.query(

                `INSERT INTO order_items
                (order_id,product_id,quantity,price)
                VALUES($1,$2,$3,$4)`,

                [
                    order_id,
                    item.product_id,
                    item.quantity,
                    item.price
                ]

            );

        }

        res.status(201).json({

            message: "Order Placed Successfully",

            order: order.rows[0]

        });

    } catch (error) {

        console.log(error);

        res.status(500).json({

            message: error.message

        });

    }

};

// ===============================
// Get Logged-in User Orders
// ===============================
exports.getMyOrders = async (req, res) => {

    try {

        const result = await db.query(

            `SELECT *
             FROM orders
             WHERE user_id = $1
             ORDER BY id DESC`,

            [req.user.id]

        );

        res.status(200).json(result.rows);

    } catch (error) {

        console.log(error);

        res.status(500).json({

            message: error.message

        });

    }

};

// ===============================
// Get All Orders (Admin)
// ===============================
exports.getAllOrders = async (req, res) => {

    try {

        const result = await db.query(

            `SELECT
                o.*,
                u.full_name,
                u.email
             FROM orders o
             JOIN users u
             ON o.user_id = u.id
             ORDER BY o.id DESC`

        );

        res.status(200).json(result.rows);

    } catch (error) {

        console.log(error);

        res.status(500).json({

            message: error.message

        });

    }

};

// ===============================
// Update Order Status (Admin)
// ===============================
exports.updateOrderStatus = async (req, res) => {

    try {

        const { id } = req.params;
        const { status } = req.body;

        await db.query(

            `UPDATE orders
             SET status = $1
             WHERE id = $2`,

            [status, id]

        );

        res.json({

            message: "Order Status Updated Successfully"

        });

    } catch (error) {

        console.log(error);

        res.status(500).json({

            message: error.message

        });

    }

};

// ===============================
// Delete Order (Admin)
// ===============================
exports.deleteOrder = async (req, res) => {

    try {

        const { id } = req.params;

        await db.query(

            "DELETE FROM order_items WHERE order_id = $1",

            [id]

        );

        await db.query(

            "DELETE FROM orders WHERE id = $1",

            [id]

        );

        res.json({

            message: "Order Deleted Successfully"

        });

    } catch (error) {

        console.log(error);

        res.status(500).json({

            message: error.message

        });

    }

};
// Get Order Details
exports.getOrderDetails = async (req, res) => {

    try {

        const { id } = req.params;

        const result = await db.query(

            `SELECT
                o.id AS order_id,
                o.total_amount,
                o.status,
                o.created_at,
                p.id AS product_id,
                p.name,
                p.image,
                oi.quantity,
                oi.price
             FROM orders o
             JOIN order_items oi
             ON o.id = oi.order_id
             JOIN products p
             ON oi.product_id = p.id
             WHERE o.id = $1`,

            [id]

        );

        if (result.rows.length === 0) {

            return res.status(404).json({
                message: "Order Not Found"
            });

        }

        res.json(result.rows);

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: error.message
        });

    }

};
// Update Order Status
exports.updateOrderStatus = async (req, res) => {

    try {

        const { id } = req.params;

        const { status } = req.body;

        const result = await db.query(

            `UPDATE orders
             SET status = $1
             WHERE id = $2
             RETURNING *`,

            [status, id]

        );

        if (result.rows.length === 0) {

            return res.status(404).json({
                message: "Order Not Found"
            });

        }

        res.json({

            message: "Order Status Updated Successfully",

            order: result.rows[0]

        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: error.message
        });

    }

};