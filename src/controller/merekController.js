import Merek from "../models/merekModel.js";
import { validationResult } from "express-validator";

// Get all mereks
export const getAllMerek = async (req, res) => {
    try {
        const Merek = await Merek.findAll();
        res.json(Merek);
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
};

// Get merek by id
export const getMerekById = async (req, res) => {
    try {
        const merek = await Merek.findByPk(req.params.id);
        if (!merek) {
            return res.status(404).json({
                message: "Id tidak ada dalam database"
            })
        };
        res.status(200).json({
            success: true,
            message: "Berhasil mendapatkan merek"
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Create merek
export const createMerek = async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty) {
        return res.status(400).json({
            errors: errors.array()
        });
    };

    try {
        const { name, description } = req.body;
        const merek = await Merek.create({ name, description });
        res.status(201).json({ merek });
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
};

// Update merek by id
export const updateMerekById = async (req, res) => {
    try {
        const merek = await Merek.findByPk(req.params.id);
        if (!merek) {
            return res.status(404).json({
                message: "Id tidak ada dalam database"
            })
        };
        res.json(merek);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Delete product by id
export const deleteMerekById = async (req, res) => {
    try {
        const merek = await Merek.findByPk(req.params.id);
        if (!merek) {
            return res.status(404).json({
                message: "Id tidak ada dalam database"
            })
        };
        await merek.destroy();
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};
