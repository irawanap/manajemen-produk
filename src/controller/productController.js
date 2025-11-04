import Product from "../models/productModel.js";
import { validationResult } from "express-validator";

// Get all products
export const getAllProducts = async (req, res) => {
    try {
        const products = await Product.findAll();
        res.json(products);
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
};

// Get product by id
export const getProductById = async (req, res) => {
    try {
        const product = await Product.findByPk(req.params.id);
        if (!product) {
            return res.status(404).json({
                message: "Id tidak ada dalam database"
            })
        };
        res.status(200).json({
            success: true,
            message: "Berhasil mendapatkan product",
            product
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Create product
export const createProduct = async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty) {
        return res.status(400).json({
            errors: errors.array()
        });
    };

    try {
        const { name, price, stock, description } = req.body;
        const product = await Product.create({ name, price, stock, description });
        res.status(201).json({ product });
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
};

// Update product by id
export const updateProductById = async (req, res) => {
    try {
        const product = await Product.findByPk(req.params.id);
        if (!product) {
            return res.status(404).json({
                message: "Id tidak ada dalam database"
            })
        };
        res.json(product);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Delete product by id
export const deleteProductById = async (req, res) => {
    try {
        const product = await Product.findByPk(req.params.id);
        if (!product) {
            return res.status(404).json({
                message: "Id tidak ada dalam database"
            })
        };
        await product.destroy();
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};
