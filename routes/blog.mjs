// routes/blog.mjs
import express from 'express';

const router = express.Router();

// Definición de las rutas del blog

// GET todos
router.get('/', (req, res) => {
res.send('Lista de blogs');
});

// GET por ID
router.get('/:id', (req, res) => {
res.send(`Blog con ID: ${req.params.id}`);
});

// POST crear
router.post('/', (req, res) => {
res.send('Nuevo blog creado');
});

export default router;