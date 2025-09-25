import { pool } from '../db.js';

export const obtenerLibros = async (peticion, respuesta) => {
    try {
        const result = await pool.query('SELECT * FROM doc.libros');

        respuesta.json(result.rows);

    } catch (err) {
        return siguiente(err)
    }
};


export const buscarLibroPorAnio = async (peticion, respuesta) => {
    const { anio_publicacion } = peticion.params;
    try {
        const result = await pool.query('SELECT * FROM doc.libros WHERE anio_publicacion = $1', [anio_publicacion]);
        respuesta.json(result.rows);

    } catch (err) {
        return siguiente(err)
    }
};


export const buscarLibroPorAutor = async (autor_id) => {
    const buscar = `%${autor_id}%`;
    const result = await pool.query(
        'SELECT * FROM doc.libros WHERE autor_id like $1',
        [buscar]
    );

    return result.rows;

};


export const buscarLibroPorCategoria = async (categoria_id) => {
    const buscar = `%${categoria_id}%`;
    const result = await pool.query(
        'SELECT * FROM doc.libros WHERE categoria_id like $1',
        [buscar]
    );

    return result.rows;
};



export const buscarLibroPorClasificacion = async (clasificacion) => {
    const buscar = `%${clasificacion}%`;

    const result = await pool.query(
        `SELECT l.* FROM doc.libros l
         JOIN doc.categorias c ON l.categoria_id = c.id_categoria
         WHERE c.clasificacion LIKE $1`,
        [buscar]
    );

     return result.rows;

};


export const crearLibro = async (titulo, anio_publicacion, autor_id, categoria_id, resumen) => {
    try {
        const query = `INSERT INTO doc.libros 
        (titulo, anio_publicacion, autor_id, categoria_id, resumen) 
        VALUES ($1, $2, $3, $4, $5) RETURNING *;`

        const result = await pool.query(query, [titulo, anio_publicacion, autor_id, categoria_id, resumen]);

        return result.rows[0];

    } catch (err) {
        return siguiente(err)
    }
};


export const actualizarLibro = async (libros) => {
    const query = `UPDATE doc.libros
    SET titulo = $1, 
     anio_publicacion = $2,
     autor_id = $3,
     categoria_id = $4,
     resumen = $5
    WHERE id_libro = $6
    RETURNING *;`

    try {
        const result = await pool.query(query, libros);
        if (result.rowCount === 0) return result.status(404).json({ message: 'Libro no encontrado' });
        respuesta.json(result.rows[0]);

    } catch (err) {
        return siguiente(err)
    }
};


export const eliminarLibro = async (id_libro) => {
    try {
        const libroAEliminar = await pool.query('SELECT * FROM doc.libros WHERE id_libro = $1', [id_libro]);
        if (libroAEliminar.rowCount === 0) throw new Error( 'Libro no encontrado');
        const result = await pool.query('DELETE FROM doc.libros WHERE id_libro = $1', [id_libro]);

        return { message: 'Libro eliminado exitosamente', libro: libroAEliminar.rows[0]  };
    } catch (err) {
        return siguiente(err)
    }
};