import { pool } from '../db.js';


export const obtenerAutores = async (peticion, respuesta) => {
    try {
        const result = await pool.query('SELECT * FROM doc.autores');

        respuesta.json(result.rows);

    } catch (err) {
        return siguiente(err)
    }
};


export const obtenerAutorPorCorreo = async (peticion, respuesta) => {
    const { correo } = peticion.params;

    try {
        const result = await pool.query('SELECT * FROM doc.autores WHERE correo = $1', [correo]);
        respuesta.json(result.rows);

    } catch (err) {
        return siguiente(err)
    }
};


export const buscarAutorPorNombre = async (nombre) => {
    const buscar = `%${nombre}%`;
    const result = await pool.query(
        'SELECT * FROM doc.autores WHERE nombre like $1',
        [buscar]
    );

    return result.rows;
};


export const crearAutor = async (nombre, nacionalidad, biografia, correo) => {
    try {
        const query = `INSERT INTO doc.autores 
        (nombre, nacionalidad, biografia, correo) 
        VALUES ($1, $2, $3, $4) RETURNING *;`

        const result = await pool.query(query, [nombre, nacionalidad, biografia, correo]);

        return result.rows[0];

    } catch (err) {
        return siguiente(err)
    }
};


export const actualizarAutor = async (autor) => {
    const query = `UPDATE doc.autores
    SET nombre = $1, 
     nacionalidad = $2,
     biografia = $3, 
     correo = $4
    WHERE id_autor = $5 
    RETURNING *;`;

    try {
        const result = await pool.query(query, autor);

        if (result.rowCount === 0) return result.status(404).json({ message: 'Autor no encontrado' });

        respuesta.json(result.rows[0]);

    } catch (err) {
        return siguiente(err)
    }
};


export const eliminarAutor = async (id_autor) => {
    try {
        const autorAEliminar = await pool.query('SELECT * FROM doc.autores WHERE id_autor = $1', [id_autor]);

        if (autorAEliminar.rowCount === 0) throw new Error( 'Autor no encontrado');

        const result = await pool.query('DELETE FROM doc.autores WHERE id_autor = $1', [id_autor]);

        return { message: 'Autor eliminado exitosamente', autor: autorAEliminar.rows[0]  };

    } catch (err) {
        return siguiente(err)
    }
};