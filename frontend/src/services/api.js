const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = "https://api.themoviedb.org/3";

export const getPopularMovies = async () => {
    const response = await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}`);
    const data = await response.json();
    return data.results;
}

export const searchMovies = async (query) => {
    const response = await fetch(`${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}`);
    const data = await response.json();
    return data.results;
}

export const getMovieTrailer = async (movieId) => {
    try {
        const response = await fetch(`${BASE_URL}/movie/${movieId}/videos?api_key=${API_KEY}`);
        const data = await response.json();
        
        // Find the first YouTube trailer or teaser
        const trailer = data.results.find(
            video => video.type === "Trailer" && video.site === "YouTube"
        ) || data.results.find(
            video => video.type === "Teaser" && video.site === "YouTube"
        ) || data.results[0];
        
        return trailer?.key || null;
    } catch (error) {
        console.error("Error fetching trailer:", error);
        return null;
    }
}