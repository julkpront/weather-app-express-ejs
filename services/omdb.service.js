/**
 * Acceso a la API de OMDB (hace el papel de "modelo": de aquí salen los datos).
 * Docs: http://www.omdbapi.com/
 */
const BASE_URL = 'https://www.omdbapi.com/';

/**
 * Busca una película por su título exacto.
 * @param {string} title
 * @returns {Promise<Object|null>} los datos de la película, o null si no existe
 */
const getFilmByTitle = async (title) => {
  const apiKey = process.env.OMDB_API_KEY;
  if (!apiKey) {
    throw new Error('Falta OMDB_API_KEY en el archivo .env');
  }

  const params = new URLSearchParams({ apikey: apiKey, t: title, plot: 'full' });
  const res = await fetch(`${BASE_URL}?${params}`);

  if (res.status === 401) throw new Error('La API key de OMDB no es válida o no está activada');
  if (!res.ok) throw new Error(`Error al consultar OMDB (${res.status})`);

  const data = await res.json();
  // OMDB responde 200 aunque no encuentre nada: lo indica con Response: "False"
  if (data.Response === 'False') return null;

  return data;
};

module.exports = { getFilmByTitle };
