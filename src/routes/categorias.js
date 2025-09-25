import { Router } from 'express';
import { validarCategoria } from '../middlewares/validacionDatos.js';
import { obtenerCategorias as obtenerCategorias, buscarCategoriaPorClasificacion as buscarCategoriaPorClasificacion, buscarCategoriaPorNombre as buscarCategoriaPorNombre, crearCategoria as crearCategoria, actualizarCategoria as actualizarCategoria, eliminarCategoria as eliminarCategoria } from '../services/servicioCategoria.js';

const router = Router();

router.get('/', obtenerCategorias);
router.get('/buscarPorClasificacion/:clasificacion', buscarCategoriaPorClasificacion);


router.get('/buscarPorNombre/:nombre_categoria', async (peticion, respuesta) => {
    const { nombre } = peticion.params;

    try {
        const allCategoriesByName = await buscarCategoriaPorNombre(nombre);

        respuesta.json(allCategoriesByName);

    } catch (err) {
        return siguiente(err)
    }
});


router.post('/', validarCategoria, async (peticion, respuesta) => {
    try {
        const { nombre_categoria, clasificacion } = peticion.body;

        const newCategorie = await crearCategoria(nombre_categoria, clasificacion);

        respuesta.status(201).json(newCategorie);

    } catch (err) {
        return siguiente(err)
    }
});


router.put('/:id_categoria', validarCategoria, async (peticion, respuesta) => {
    try {
        const { nombre_categoria, clasificacion } = peticion.body;

        const { id_categoria } = peticion.params;

        const categoria = [nombre_categoria, clasificacion, id_categoria];

        const updatedCategorie = await actualizarCategoria(categoria);

        respuesta.status(201).json(updatedCategorie);

    } catch (err) {
        return siguiente(err)
    }
});


router.delete('/:id_categoria', async (peticion, respuesta) => {
    try {
        const { id_categoria } = peticion.params;

        const result = await eliminarCategoria(id_categoria);

        respuesta.status(200).json(result);

    } catch (err) {
        return siguiente(err)
    }
});

export default router;