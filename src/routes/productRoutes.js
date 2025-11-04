import express from "express";
import { body } from "express-validator";
import { 
    getAllProducts,
    getProductById,
    createProduct,
    updateProductById,
    deleteProductById,
} from "../controller/productController.js";

const router = express.Router();

router.get("/", getAllProducts);
router.get("/:id", getProductById);
router.post(
    "/createpostproduct",
    [
        body("name").notEmpty().withMessage("Harus menggunakan angka dan huruf"),
        body("price").isFloat({ gt: 0}).withMessage("Angka tidak boleh < 0"),
    ],
    createProduct
);
router.put("/:id", updateProductById);
router.delete("/:id", deleteProductById);

export default router;
