import { Router } from 'express';
import { validarLibro } from '../middlewares/validacionDatos.js';
import { obtenerLibros as obtenerLibros, buscarLibroPorAnio as buscarLibroPorAnio, buscarLibroPorCategoria as buscarLibroPorCategoria, buscarLibroPorAutor as buscarLibroPorAutor, buscarLibroPorClasificacion as buscarLibroPorClasificacion, crearLibro as crearLibro, actualizarLibro as actualizarLibro, eliminarLibro as eliminarLibro } from '../services/servicioLibro.js';


const router = Router();

router.get('/', obtenerLibros);
router.get('/buscarPorAnioPublicacion/:anio_publicacion', buscarLibroPorAnio);

router.get('/buscarPorCategoria/:categoria_id', async (peticion, respuesta) => {
    const { categoria_id } = peticion.params;

    try {
        const allBooksByCategory = await buscarLibroPorCategoria(categoria_id);

        respuesta.json(allBooksByCategory);

    } catch (err) {
        return siguiente(err)
    }
});


router.get('/buscarPorAutor/:autor_id', async (peticion, respuesta) => {
    const { autor_id } = peticion.params;

    try {
        const allBooksByAuthor = await buscarLibroPorAutor(autor_id);

        respuesta.json(allBooksByAuthor);

    } catch (err) {
        return siguiente(err)
    }
});


router.get('/buscarPorClasificacion/:clasificacion', async (peticion, respuesta) => {
    const { clasificacion } = peticion.params;

    try {
        const allBooksByClasificacion = await buscarLibroPorClasificacion(clasificacion);

        respuesta.json(allBooksByClasificacion);

    } catch (err) {
        return siguiente(err)
    }
});


router.post('/', validarLibro, async (peticion, respuesta) => {
    try {
        const { titulo, anio_publicacion, autor_id, categoria_id, resumen } = peticion.body;

        const newBook = await crearLibro(titulo, anio_publicacion, autor_id, categoria_id, resumen);

        respuesta.status(201).json(newBook);

    } catch (err) {
        return siguiente(err)
    }
});


router.put('/:id_libro', validarLibro, async (peticion, respuesta) => {
    try {
        const { titulo, anio_publicacion, autor_id, categoria_id, resumen } = peticion.body;

        const { id_libro } = peticion.params;

        const libro = [titulo, anio_publicacion, autor_id, categoria_id, resumen, id_libro];

        const updatedBook = await actualizarLibro(libro);

        respuesta.status(201).json(updatedBook);

    } catch (err) {
        return siguiente(err)
    }
});


router.delete('/:id_libro', async (peticion, respuesta) => {
    try {
        const { id_libro } = peticion.params;

        const result = await eliminarLibro(id_libro);

        respuesta.status(200).json(result);

    } catch (err) {
        return siguiente(err)
    }
});


export default router;