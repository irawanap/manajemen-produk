import express from "express";
import { body } from "express-validator";
import { 
    getMerekById,
    getAllMerek,
    createMerek,
    updateMerekById,
    deleteMerekById,
} from "../controller/merekController.js";

const router = express.Router();

router.get("/", getAllMerek);
router.get("/:id", getMerekById);
router.post(
    "/createpostmerek",
    [
        body("name").notEmpty().withMessage("Harus menggunakan angka dan huruf"),
    ],
    createMerek
);
router.put("/:id", updateMerekById);
router.delete("/:id", deleteMerekById);

export default router;
