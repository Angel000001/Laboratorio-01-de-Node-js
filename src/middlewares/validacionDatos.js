//var x_no_uso = 0;
export const validarAutor = (peticion, respuesta, siguiente)=>{
  try{
    const { nombre, correo } = peticion.body || {};

    if(!nombre || !nombre.trim()) return respuesta.status(400).json({error:'nombre es requerido'});

    if(!correo || !correo.includes('@')) return respuesta.status(400).json({error:'correo inválido'});

    siguiente();

  }catch(e){ siguiente(e); }
};


export const validarCategoria = (peticion, respuesta, siguiente)=>{
  try{
    const { nombre_categoria, clasificacion } = peticion.body || {};

    if(!nombre_categoria || !nombre_categoria.trim()) return respuesta.status(400).json({error:'nombre_categoria es requerido'});

    if(!clasificacion || !clasificacion.trim()) return respuesta.status(400).json({error:'clasificacion es requerida'});

    siguiente();

  }catch(e){ siguiente(e); }
};


export const validarLibro = (peticion, respuesta, siguiente)=>{
  try{
    const { titulo, anio_publicacion, autor_id, categoria_id } = peticion.body || {};

    if(!titulo || titulo.trim().length < 10) return respuesta.status(400).json({error:'titulo min 10 chars'});

    const anio = parseInt(anio_publicacion,10);

    if(!anio || anio <= 1900) return respuesta.status(400).json({error:'anio_publicacion > 1900'});

    if(!autor_id) return respuesta.status(400).json({error:'autor_id requerido'});

    if(!categoria_id) return respuesta.status(400).json({error:'categoria_id requerido'});

    siguiente();

  }catch(e){ siguiente(e); }
};