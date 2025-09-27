import type { Movie } from "../types"

interface MovieCardProps {
    movie: Movie;
    onClick: () => void;
}

const MovieCard = ({movie, onClick}: MovieCardProps) => {
    return(
        <div className="movie-card" onClick={onClick}>
            {movie.posterPath ? (
                <img 
                    src={movie.posterPath} 
                    alt={`Affiche du film ${movie.title}`}
                    className="movie-poster"
                />
            ) : (
                <div className="no-poster">
                    <span>Aucune affiche disponible</span>
                </div>
            )}
            <div className="movie-info">
                <h3 className="movie-title">{movie.title}</h3>
                <p className="movie-year">{movie.year}</p>
            </div>
        </div>
    )
}

export default MovieCard;