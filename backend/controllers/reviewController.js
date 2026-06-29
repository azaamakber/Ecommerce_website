const db = require("../config/db");

// Add Review
exports.addReview = async (req, res) => {

    try {

        const user_id = req.user.id;

       const { product_id, rating, comment } = req.body;

        const exists = await db.query(

            "SELECT * FROM reviews WHERE user_id=$1 AND product_id=$2",

            [user_id, product_id]

        );

        if (exists.rows.length > 0) {

            return res.status(400).json({

                message: "You already reviewed this product"

            });

        }

        const result = await db.query(

            `INSERT INTO reviews
(user_id, product_id, rating, comment)
VALUES($1,$2,$3,$4)`,

            [
    user_id,
    product_id,
    rating,
    comment
]

        );

        res.status(201).json({

            message: "Review Added Successfully",

            review: result.rows[0]

        });

    } catch (error) {

        console.log(error);

        res.status(500).json({

            message: error.message

        });

    }

};

// Get Reviews By Product
exports.getReviews = async (req, res) => {

    try {

        const result = await db.query(

            `SELECT

                r.id,

                r.rating,

                r.comment,

                r.created_at,

                u.full_name

            FROM reviews r

            JOIN users u

            ON r.user_id = u.id

            WHERE r.product_id = $1

            ORDER BY r.created_at DESC`,

            [req.params.product_id]

        );

        res.json(result.rows);

    } catch (error) {

        console.log(error);

        res.status(500).json({

            message: error.message

        });

    }

};

// Delete Review
exports.deleteReview = async (req, res) => {

    try {

        await db.query(

            "DELETE FROM reviews WHERE id=$1 AND user_id=$2",

            [
                req.params.id,
                req.user.id
            ]

        );

        res.json({

            message: "Review Deleted Successfully"

        });

    } catch (error) {

        console.log(error);

        res.status(500).json({

            message: error.message

        });

    }

};