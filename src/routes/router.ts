import { body } from "express-validator";
import { Router } from "express";
import { AuthController } from "../controllers/AuthController";
import { handleInputErrors } from "../middleware/handleInputErrors";

const router = Router();

router.post("/auth/register", 
    body("name").notEmpty().trim().withMessage("El nombre es obligatorio"),
    body("handle").notEmpty().trim().withMessage("El handle es obligatorio"),
    body("email").notEmpty().trim().isEmail().withMessage("El email es obligatorio"),
    body("password").notEmpty().trim().withMessage("El password es obligatorio"),
    handleInputErrors,
    AuthController.register
);

export default router;