//var x_no_uso = 0; 
export const manejadorDeErrores = (err, peticion, respuesta, siguiente) => {
    console.error(err);

    const statusCode = err.statusCode || 500;
    const message = err.message || 'Internal Server Error';

    respuesta.status(statusCode).json({
         status: 'error',
        message 
    });

};

