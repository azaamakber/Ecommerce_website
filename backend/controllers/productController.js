const db = require("../config/db");

// Get All Products
exports.getProducts = async (req, res) => {
    try {
        const result = await db.query(`
            SELECT
                p.*,
                c.name AS category
            FROM products p
            LEFT JOIN categories c
            ON p.category_id = c.id
            ORDER BY p.id ASC
        `);

        res.status(200).json(result.rows);

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Server Error"
        });
    }
};

// Get Product By ID
exports.getProductById = async (req, res) => {
    try {

        const { id } = req.params;

        const result = await db.query(
            "SELECT * FROM products WHERE id = $1",
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Product Not Found"
            });
        }

        res.status(200).json(result.rows[0]);

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Server Error"
        });
    }
};
// Search Products
exports.searchProducts = async (req, res) => {

    try {

        const { keyword } = req.query;

        const result = await db.query(

            `SELECT *
             FROM products
             WHERE LOWER(name) LIKE LOWER($1)
             ORDER BY id DESC`,

            [`%${keyword}%`]

        );

        res.status(200).json(result.rows);

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: error.message
        });

    }

};

// Get Products By Category
exports.getProductsByCategory = async (req, res) => {

    try {

        const { id } = req.params;

        const result = await db.query(

            `SELECT
                p.*,
                c.name AS category
            FROM products p
            LEFT JOIN categories c
            ON p.category_id = c.id
            WHERE p.category_id = $1
            ORDER BY p.id DESC`,

            [id]

        );

        res.status(200).json(result.rows);

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: error.message
        });

    }

};
// Add Product
exports.addProduct = async (req, res) => {
    try {

        const {
            name,
            description,
            price,
            stock,
            category_id
        } = req.body;

        const image = req.file ? req.file.filename : null;

        const result = await db.query(
            `INSERT INTO products
            (name, description, price, stock, image, category_id)
            VALUES ($1,$2,$3,$4,$5,$6)
            RETURNING *`,
            [
                name,
                description,
                price,
                stock,
                image,
                category_id
            ]
        );

        res.status(201).json(result.rows[0]);

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Server Error"
        });
    }
};

// Update Product
exports.updateProduct = async (req, res) => {

    try {

        const { id } = req.params;

        const {
            name,
            description,
            price,
            stock,
            category_id
        } = req.body;

        let image = null;

        if (req.file) {
            image = req.file.filename;
        }

        if (image) {

            await db.query(

                `UPDATE products
                SET
                    name=$1,
                    description=$2,
                    price=$3,
                    stock=$4,
                    image=$5,
                    category_id=$6
                WHERE id=$7`,

                [
                    name,
                    description,
                    price,
                    stock,
                    image,
                    category_id,
                    id
                ]

            );

        } else {

            await db.query(

                `UPDATE products
                SET
                    name=$1,
                    description=$2,
                    price=$3,
                    stock=$4,
                    category_id=$5
                WHERE id=$6`,

                [
                    name,
                    description,
                    price,
                    stock,
                    category_id,
                    id
                ]

            );

        }

        res.json({
            message: "Product Updated Successfully"
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: error.message
        });

    }

};
// Delete Product
exports.deleteProduct = async (req, res) => {
    try {

        await db.query(
            "DELETE FROM products WHERE id = $1",
            [req.params.id]
        );

        res.json({
            message: "Product Deleted Successfully"
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Server Error"
        });
    }
};

// Get Latest Products
exports.getLatestProducts = async (req, res) => {

    try {

        const result = await db.query(

            `SELECT
                p.*,
                c.name AS category
            FROM products p
            LEFT JOIN categories c
            ON p.category_id = c.id
            ORDER BY p.created_at DESC
            LIMIT 8`

        );

        res.status(200).json(result.rows);

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: error.message
        });

    }

};
// Get Products with Pagination
exports.getPaginatedProducts = async (req, res) => {

    try {

        const page = parseInt(req.query.page) || 1;

        const limit = parseInt(req.query.limit) || 5;

        const offset = (page - 1) * limit;

        const products = await db.query(

            `SELECT
                p.*,
                c.name AS category
             FROM products p
             LEFT JOIN categories c
             ON p.category_id = c.id
             ORDER BY p.id DESC
             LIMIT $1 OFFSET $2`,

            [limit, offset]

        );

        const total = await db.query(
            "SELECT COUNT(*) FROM products"
        );

        res.json({

            currentPage: page,

            totalProducts: Number(total.rows[0].count),

            totalPages: Math.ceil(total.rows[0].count / limit),

            products: products.rows

        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: error.message
        });

    }

};