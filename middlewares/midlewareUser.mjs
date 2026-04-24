import { body, validationResult } from 'express-validator';

export const validateUser = [
body('nombreSuperHeroe')
    .trim()
    .notEmpty().withMessage("El nombre no puede estar vacío")
    .isLength({ min: 3 }).withMessage("El nombre debe tener al menos 3 caracteres")
    .isLength({ max: 60 }).withMessage("El nombre no puede tener más de 60 caracteres"),

body('edad')
    .notEmpty().withMessage("La edad no puede estar vacía")
    .isInt({ min: 0 }).withMessage("La edad debe ser un número entero mayor a 0"),

body('poderes')
    .isArray({ min: 1 }).withMessage("Los poderes deben ser un array con al menos un elemento"),

body('poderes.*')
    .isString().withMessage("Cada poder debe ser texto")
    .trim()
    .isLength({ min: 3 }).withMessage("Cada poder debe tener al menos 3 caracteres")
    .isLength({ max: 60 }).withMessage("Cada poder no puede tener más de 60 caracteres"),

(req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
    return res.status(400).json({
        mensaje: 'Error de validación',
        errores: errors.array()
    });
    }
    next();
}
];