/** 404: ninguna ruta ha respondido. */
const error404 = (req, res) => {
  res.status(404).render('error', {
    title: 'Página no encontrada',
    status: 404,
    message: `No existe la página ${req.originalUrl}`,
  });
};

/** Manejador general de errores (4 parámetros: así Express sabe que es de errores). */
// eslint-disable-next-line no-unused-vars
const errorHandler = (err, req, res, next) => {
  console.error(err);
  res.status(500).render('error', { title: 'Error', status: 500, message: err.message });
};

module.exports = { error404, errorHandler };
