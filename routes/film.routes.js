const router = require('express').Router();
const filmController = require('../controllers/film.controller');

// GET http://localhost:3000 → formulario de búsqueda (home.pug)
router.get('/', filmController.getHome);

// POST http://localhost:3000/film → lo envía el formulario y redirige a /film/:title
router.post('/film', filmController.postFilm);

// GET http://localhost:3000/film/:title → detalle de la peli (film.pug)
router.get('/film/:title', filmController.getFilm);

module.exports = router;
