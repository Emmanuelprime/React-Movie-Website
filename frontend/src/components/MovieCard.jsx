import "../css/MovieCard.css"
import { useMovieContext } from "../contexts/MovieContext";
import { useState } from "react";
import { getMovieTrailer } from "../services/api";
import TrailerModal from "./TrailerModal";

function MovieCard({movie}){
    const { addToFavorites, removeFromFavorites, isFavorite } = useMovieContext();
    const favorite = isFavorite(movie.id);
    const [showTrailer, setShowTrailer] = useState(false);
    const [trailerKey, setTrailerKey] = useState(null);
    const [loadingTrailer, setLoadingTrailer] = useState(false);

    function handleFavoriteClick(e){
        e.preventDefault();
        if (favorite){
            removeFromFavorites(movie.id);
        } else {
            addToFavorites(movie);
        }
        
    }

    const handleWatchTrailer = async (e) => {
        e.preventDefault();
        setLoadingTrailer(true);
        
        const key = await getMovieTrailer(movie.id);
        if (key) {
            setTrailerKey(key);
            setShowTrailer(true);
        } else {
            alert("Trailer not available for this movie.");
        }
        setLoadingTrailer(false);
    };

    const closeTrailer = () => {
        setShowTrailer(false);
        setTrailerKey(null);
    };

    return (
        <>
            <div className="movie-card">
                <div className="movie-poster">
                    <img src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} alt={movie.title} />
                    <div className="movie-overlay">
                        <button 
                            className="watch-trailer-btn" 
                            onClick={handleWatchTrailer}
                            disabled={loadingTrailer}
                        >
                            {loadingTrailer ? "Loading..." : "▶ Watch Trailer"}
                        </button>
                    </div>
                    <button className={`favorite-btn ${favorite ? "active" : ""}`} onClick={handleFavoriteClick}>
                        ♥
                    </button>
                </div>
                <div className="movie-info">
                    <h3>{movie.title}</h3>
                    <p className="movie-year">{movie.release_date?.split("-")[0]}</p>
                    {movie.overview && (
                        <p className="movie-description">
                            {movie.overview.length > 120 
                                ? `${movie.overview.substring(0, 120)}...` 
                                : movie.overview}
                        </p>
                    )}
                </div>
            </div>
            
            {showTrailer && (
                <TrailerModal 
                    trailerKey={trailerKey} 
                    onClose={closeTrailer}
                    movieTitle={movie.title}
                />
            )}
        </>
    );
}

export default MovieCard;