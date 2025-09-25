import { Router } from 'express';
import { validarAutor } from '../middlewares/validacionDatos.js';
import { obtenerAutores as obtenerAutores, obtenerAutorPorCorreo as obtenerAutorPorCorreo, buscarAutorPorNombre as buscarAutorPorNombre, crearAutor as crearAutor, actualizarAutor as actualizarAutor, eliminarAutor as eliminarAutor } from '../services/servicioAutor.js';

const router = Router();

router.get('/', obtenerAutores);
router.get('/buscarPorCorreo/:correo', obtenerAutorPorCorreo);

router.get('/buscarPorNombre/:nombre', async (peticion, respuesta) => {
    const { nombre } = peticion.params;

    try {
        const allAuthorsByName = await buscarAutorPorNombre(nombre);

        respuesta.json(allAuthorsByName);

    } catch (err) {
        return siguiente(err)
    }
});


router.post('/', validarAutor, async (peticion, respuesta) => {
    try {
        const { nombre, nacionalidad, biografia, correo } = peticion.body;

        const newAuthor = await crearAutor(nombre, nacionalidad, biografia, correo);

        respuesta.status(201).json(newAuthor);

    } catch (err) {
        return siguiente(err)
    }
});


router.put('/:id_autor', validarAutor, async (peticion, respuesta) => {
    try {
        const { nombre, nacionalidad, biografia, correo } = peticion.body;

        const { id_autor } = peticion.params;

        const autor = [nombre, nacionalidad, biografia, correo, id_autor];

        const updatedAuthor = await actualizarAutor(autor);

        respuesta.status(201).json(updatedAuthor);

    } catch (err) {
        return siguiente(err)
    }
});


router.delete('/:id_autor', async (peticion, respuesta) => {
    try {
        const { id_autor } = peticion.params;

        const result = await eliminarAutor(id_autor);

        respuesta.status(200).json(result);

    } catch (err) {
        return siguiente(err)
    }
});

export default router;