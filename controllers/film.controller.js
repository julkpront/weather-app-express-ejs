const { getFilmByTitle } = require('../services/omdb.service');

/** GET / → home.pug con el buscador */
const getHome = (req, res) => {
  res.render('home', { title: 'Buscador de películas' });
};

/**
 * POST /film → recoge el título del formulario y redirige a GET /film/:title.
 * (Patrón POST → redirect → GET: si se recarga la página no se reenvía el formulario.)
 */
const postFilm = (req, res) => {
  const title = req.body.title?.trim();
  if (!title) {
    return res.status(400).render('home', {
      title: 'Buscador de películas',
      error: 'Escribe el título de una película',
    });
  }
  return res.redirect(`/film/${encodeURIComponent(title)}`);
};

/**
 * GET /film/:title → pide la película a OMDB y renderiza film.pug.
 * Si OMDB falla, el error llega solo al errorHandler (Express 5 reenvía los errores async).
 */
const getFilm = async (req, res) => {
  const { title } = req.params;
  const film = await getFilmByTitle(title);

  if (!film) {
    return res.status(404).render('film', { title, film: null });
  }

  return res.render('film', {
    title: film.Title,
    film: {
      title: film.Title,
      year: film.Year,
      director: film.Director,
      actors: film.Actors,
      genre: film.Genre,
      runtime: film.Runtime,
      plot: film.Plot,
      rating: film.imdbRating,
      // OMDB pone "N/A" cuando no tiene póster
      poster: film.Poster && film.Poster !== 'N/A' ? film.Poster : '/img/no-poster.svg',
    },
  });
};

module.exports = { getHome, postFilm, getFilm };
