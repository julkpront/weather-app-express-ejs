require('dotenv').config({ quiet: true }); // lee el .env (OMDB_API_KEY, PORT)

const express = require('express');
const filmRoutes = require('./routes/film.routes');
const { error404, errorHandler } = require('./middlewares/errors');

const app = express();
const port = process.env.PORT || 3000;

// Motor de plantillas: Pug
app.set('view engine', 'pug');
app.set('views', './views');

// Middlewares
app.use(express.urlencoded({ extended: true })); // leer el formulario de búsqueda (POST /film)
app.use(express.static('public'));

// Rutas web
app.use('/', filmRoutes);

// Errores: primero el 404 y al final el manejador general
app.use(error404);
app.use(errorHandler);

app.listen(port, () => {
  console.log(`🎬 Films en http://localhost:${port}`);
});

module.exports = app;
