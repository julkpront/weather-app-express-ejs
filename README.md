# 🎬 Films — Server Render con Express + Pug

Ejercicio **"Server Render con Express + Pug"**: buscador de películas que consulta la
[API de OMDB](http://www.omdbapi.com/) desde el servidor y renderiza el resultado con Pug.

## Rutas

| Método | Ruta | Qué hace |
| --- | --- | --- |
| GET | `/` | Renderiza `home.pug` con el formulario de búsqueda |
| POST | `/film` | Recibe el título del formulario y hace `res.redirect('/film/:title')` |
| GET | `/film/:title` | Hace un `fetch` a OMDB y renderiza `film.pug` con título, año, director, reparto, sinopsis, póster... |

Si la película no existe se muestra "Sin resultados". Si OMDB falla o falta la API key, se muestra una página de error.

## Estructura

```
02-films-omdb/
├── app.js
├── routes/film.routes.js
├── controllers/film.controller.js
├── services/omdb.service.js   # fetch a OMDB (los datos)
├── middlewares/errors.js      # 404 y manejador de errores
├── views/  layout.pug · partials/header.pug · home.pug · film.pug · error.pug
├── public/ css · img
└── .env.example
```

## Configuración

1. Pide una API key gratuita en http://www.omdbapi.com/apikey.aspx (llega por email y hay que activarla desde el enlace del correo).
2. Copia `.env.example` como `.env` y pon tu clave:

   ```
   OMDB_API_KEY=tu_api_key_aqui
   PORT=3000
   ```

   El `.env` está en `.gitignore`: **no se sube a GitHub**.

## Arrancar

```bash
npm install
npm start      # o npm run dev
```

Abre http://localhost:3000 y busca, por ejemplo, *The Matrix* o *Coco*.
