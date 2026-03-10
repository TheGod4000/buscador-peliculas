const API_KEY = '1b1f9cad'
const BASE_URL = 'https://www.omdbapi.com/'

export const searchMovies = async (params) => {
  const queryParams = new URLSearchParams({
    apikey: API_KEY,
    s: params.query,
    type: params.type || 'movie',
    y: params.year || '',
    page: params.page || 1
  })
  
  const response = await fetch(`${BASE_URL}?${queryParams}`)
  if (!response.ok) throw new Error('Error en la petición de red')
  return await response.json()
}

export const getMovieDetails = async (imdbID) => {
  const queryParams = new URLSearchParams({
    apikey: API_KEY,
    i: imdbID,
    plot: 'full'
  })

  const response = await fetch(`${BASE_URL}?${queryParams}`)
  if (!response.ok) throw new Error('Error en la petición de red')
  return await response.json()
}