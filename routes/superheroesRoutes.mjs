import express from 'express';

import {
obtenerSuperheroePorIdController,
obtenerTodosLosSuperheroesController,
crearSuperheroeController,
actualizarSuperheroeController,
eliminarSuperheroePorIdController,
eliminarSuperheroePorNombreController
} from '../controllers/superheroesController.mjs';

import { validateUser } from '../middlewares/midlewareUser.mjs';

const router = express.Router();

// GET todos
router.get('/', obtenerTodosLosSuperheroesController);

// GET por ID
router.get('/:id', obtenerSuperheroePorIdController);

// POST
router.post('/', validateUser, crearSuperheroeController);

// PUT
router.put('/:id', actualizarSuperheroeController);

// DELETE por nombre
router.delete('/nombre/:nombre', eliminarSuperheroePorNombreController);

// DELETE por ID
router.delete('/:id', eliminarSuperheroePorIdController);

export default router;