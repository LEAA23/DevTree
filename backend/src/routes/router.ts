import { body } from "express-validator";
import { Router } from "express";
import { AuthController } from "../controllers/AuthController";
import { handleInputErrors } from "../middlewares/handleInputErrors";
import { isAuth } from "../middlewares/isAuth";

const router = Router();

router.post("/auth/register", 
    body("name").notEmpty().trim().withMessage("El nombre es obligatorio"),
    body("handle").notEmpty().trim().withMessage("El handle es obligatorio"),
    body("email").notEmpty().trim().isEmail().withMessage("El email es obligatorio"),
    body("password").notEmpty().trim().isLength({ min: 8 }).withMessage("El password debe tener mínimo 8 caracteres"),
    handleInputErrors,
    AuthController.register
);

router.post("/auth/login",
    body("email").notEmpty().trim().isEmail().withMessage("El email es obligatorio"),
    body("password").notEmpty().trim().withMessage("El password es obligatorio"),
    handleInputErrors,
    AuthController.login
);

router.get("/user",
    isAuth,
    handleInputErrors,
    AuthController.getUser
)

export default router;