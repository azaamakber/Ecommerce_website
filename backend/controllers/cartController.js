const db = require("../config/db");

// Add To Cart
exports.addToCart = async (req, res) => {

    try {

        const user_id = req.user.id;

        const { product_id, quantity } = req.body;

        const existing = await db.query(

            "SELECT * FROM cart WHERE user_id=$1 AND product_id=$2",

            [user_id, product_id]

        );

        if (existing.rows.length > 0) {

            await db.query(

                `UPDATE cart
                 SET quantity = quantity + $1
                 WHERE user_id=$2 AND product_id=$3`,

                [quantity, user_id, product_id]

            );

        } else {

            await db.query(

                `INSERT INTO cart
                (user_id, product_id, quantity)
                VALUES ($1, $2, $3)`,

                [user_id, product_id, quantity]

            );

        }

        res.json({
            message: "Product Added To Cart"
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: error.message
        });

    }

};

// Get My Cart
exports.getCart = async (req, res) => {

    try {

        const result = await db.query(

            `SELECT
                c.id,
                p.name,
                p.price,
                p.image,
                c.quantity,
                (p.price * c.quantity) AS total
            FROM cart c
            JOIN products p
            ON c.product_id = p.id
            WHERE c.user_id = $1`,

            [req.user.id]

        );



        res.json(result.rows);

    } 
    
    catch (error) {

        console.log(error);

        res.status(500).json({
            message: error.message
        });

    }

};

// Update Cart Quantity
exports.updateCart = async (req, res) => {

    try {

        const { id } = req.params;
        const { quantity } = req.body;

        await db.query(

            `UPDATE cart
             SET quantity = $1
             WHERE id = $2 AND user_id = $3`,

            [
                quantity,
                id,
                req.user.id
            ]

        );

        res.json({
            message: "Cart Updated Successfully"
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: error.message
        });

    }

};
// Remove From Cart
exports.removeFromCart = async (req, res) => {

    try {

        await db.query(
            "DELETE FROM cart WHERE id = $1 AND user_id = $2",
            [req.params.id, req.user.id]
        );

        res.json({
            message: "Item Removed Successfully"
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: error.message
        });

    }

};
// Clear Cart
exports.clearCart = async (req, res) => {

    try {

        await db.query(
            "DELETE FROM cart WHERE user_id = $1",
            [req.user.id]
        );

        res.json({
            message: "Cart Cleared Successfully"
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: error.message
        });

    }

};