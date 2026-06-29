const db = require("../config/db");

// Add to Wishlist
exports.addToWishlist = async (req, res) => {

    try {

        const user_id = req.user.id;
        const { product_id } = req.body;

        const exists = await db.query(
            "SELECT * FROM wishlist WHERE user_id=$1 AND product_id=$2",
            [user_id, product_id]
        );

        if (exists.rows.length > 0) {

            return res.json({
                message: "Product Already In Wishlist"
            });

        }

        await db.query(

            `INSERT INTO wishlist
            (user_id, product_id)
            VALUES($1,$2)`,

            [user_id, product_id]

        );

        res.json({
            message: "Product Added To Wishlist"
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: error.message
        });

    }

};

// Get Wishlist
exports.getWishlist = async (req, res) => {

    try {

        const result = await db.query(

            `SELECT
                w.id,
                p.id AS product_id,
                p.name,
                p.price,
                p.image
            FROM wishlist w
            JOIN products p
            ON w.product_id = p.id
            WHERE w.user_id = $1`,

            [req.user.id]

        );

        res.json(result.rows);

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: error.message
        });

    }

};

// Remove Wishlist Item
exports.removeWishlist = async (req, res) => {

    try {

        await db.query(

            "DELETE FROM wishlist WHERE id=$1 AND user_id=$2",

            [
                req.params.id,
                req.user.id
            ]

        );

        res.json({
            message: "Wishlist Item Removed"
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: error.message
        });

    }

};