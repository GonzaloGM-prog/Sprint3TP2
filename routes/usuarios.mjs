import express from 'express';
import { validateUser } from '../middlewares/midlewareUser.mjs';

const router = express.Router();

//  SIN validación
router.post('/sin-validacion', (req, res) => {
const { name, email } = req.body;
res.send(`Hola ${name}, tu email es ${email}`);
});

//  CON validación (usa middleware)
router.post('/usuarios', validateUser, (req, res) => {
const { name, email } = req.body;
res.send(`Usuario válido creado: ${name} - ${email}`);
});

export default router;