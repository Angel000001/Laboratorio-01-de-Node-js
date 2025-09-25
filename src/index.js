import express from 'express';
import authorsRouter from './routes/autores.js';
import categoriesRouter from './routes/categorias.js';
import booksRouter from './routes/libros.js';
import { manejadorDeErrores } from './middlewares/Errores.js';
import dotenv from 'dotenv';

dotenv.config();

const app = express();

app.use(express.json());


app.get('/', (peticion, respuesta) => {
  respuesta.send('Hola Mundo UNICAES! El servidor está funcionando correctamente.');

});


app.use('/autores', authorsRouter);

app.use('/categorias', categoriesRouter);

app.use('/libros', booksRouter);

app.use(manejadorDeErrores);

app.listen(process.env.PORT || 3000, () => {
    console.log(`Servidor corriendo en http://localhost:${process.env.PORT || 3000}`);

});