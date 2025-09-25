import { pool } from '../db.js';

export const obtenerCategorias = async (peticion, respuesta) => {
    try {
        const result = await pool.query('SELECT * FROM doc.categorias');

        respuesta.json(result.rows);

    } catch (err) {
        return siguiente(err)
    }
};


export const buscarCategoriaPorClasificacion = async (peticion, respuesta) => {
    const { clasificacion } = peticion.params;

    try {
        const result = await pool.query('SELECT * FROM doc.categorias WHERE clasificacion = $1', [clasificacion]);

        respuesta.json(result.rows);

    } catch (err) {
        return siguiente(err)
    }
};


export const buscarCategoriaPorNombre = async (nombre_categoria) => {
    const buscar = `%${nombre_categoria}%`;
    const result = await pool.query(
        'SELECT * FROM doc.categorias WHERE nombre_categoria like $1',
        [buscar]
    );


    return result.rows;

};


export const crearCategoria = async (nombre_categoria, clasificacion) => {
    try {
        const query = `INSERT INTO doc.categorias
        (nombre_categoria, clasificacion) 
        VALUES ($1, $2) RETURNING *;`

        const result = await pool.query(query, [nombre_categoria, clasificacion]);

        return result.rows[0];

    } catch (err) {
        return siguiente(err)
    }
};


export const actualizarCategoria = async (categoria) => {
    const query = `UPDATE doc.categorias
    SET nombre_categoria = $1, 
     clasificacion = $2,
    WHERE id_categoria = $3 
    RETURNING *;`

    try {
        const result = await pool.query(query, autor);
        if (result.rowCount === 0) return result.status(404).json({ message: 'Categoria no encontrado' });

        respuesta.json(result.rows[0]);

    } catch (err) {
        return siguiente(err)
    }
};


export const eliminarCategoria = async (id_categoria) => {
    try {
        const categoriaAEliminar = await pool.query('SELECT * FROM doc.categorias WHERE id_categoria = $1', [id_categoria]);

        if (categoriaAEliminar.rowCount === 0) throw new Error( 'Categoria no encontrada');

        const result = await pool.query('DELETE FROM doc.categorias WHERE id_categoria = $1', [id_categoria]);

        return { message: 'Categoria eliminada exitosamente', categoria: categoriaAEliminar.rows[0]  };

    } catch (err) {
        return siguiente(err)
    }
};