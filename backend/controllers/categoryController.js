const db = require("../config/db");

// Get All Categories
exports.getCategories = async (req, res) => {

    try {

        const result = await db.query(
            "SELECT * FROM categories ORDER BY id ASC"
        );

        res.json(result.rows);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

// Add Category
exports.addCategory = async (req, res) => {

    try {

        const { name } = req.body;

        const result = await db.query(

            `INSERT INTO categories(name)
             VALUES($1)
             RETURNING *`,

            [name]

        );

        res.status(201).json(result.rows[0]);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

// Update Category
exports.updateCategory = async (req, res) => {

    try {

        const { id } = req.params;

        const { name } = req.body;

        await db.query(

            `UPDATE categories
             SET name=$1
             WHERE id=$2`,

            [name, id]

        );

        res.json({
            message: "Category Updated Successfully"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

// Delete Category
exports.deleteCategory = async (req, res) => {

    try {

        await db.query(
            "DELETE FROM categories WHERE id=$1",
            [req.params.id]
        );

        res.json({
            message: "Category Deleted Successfully"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};