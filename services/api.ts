import { Movie } from "@/types/movie";

const apiKey = process.env.EXPO_PUBLIC_MOVIE_API_KEY;

if (!apiKey) {
    throw new Error("API key is not defined. Please set EXPO_PUBLIC_MOVIE_API_KEY in your environment variables."); 
}

export const TMDB_CONFIG = {
  baseUrl: 'https://api.themoviedb.org/3',
  apiKey: apiKey,
  headers:{
    accept: 'application/json',
    Authorization: `Bearer ${apiKey}`,
  }
}

export const fetchMovies = async (query: string) => {
    const endpoint = query ? `${TMDB_CONFIG.baseUrl}/search/movie?query=${encodeURIComponent(query)}` : `${TMDB_CONFIG.baseUrl}/discover/movie?sort_by=popularity.desc`;
    const response = await fetch(endpoint, {
        method: 'GET',
        headers: TMDB_CONFIG.headers,
    });
  console.log(response)
    if(!response.ok){
        throw new Error(`Error fetching movies: ${response.statusText}`);
    }
    const data = await response.json();

    return data.results as Movie[];

}


export const fetchMovieDetails = async (movieId: string) => {
  try {
    const response = await fetch(`${TMDB_CONFIG.baseUrl}/movie/${movieId}?api_key=${TMDB_CONFIG.apiKey}`, {
      method: 'GET',
      headers: TMDB_CONFIG.headers,
    });
    if (!response.ok) {
      throw new Error(`Error fetching movie details: ${response.statusText}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching movie details:', error);
  }
}