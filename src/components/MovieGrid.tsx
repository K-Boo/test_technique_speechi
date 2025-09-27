import MovieCard from "./MovieCard";
import type { Movie } from "../types";

interface MovieGridProps {
    listOfMovies: Movie[];
    onMovieClick: (movie: Movie | null) => void;
}

const MovieGrid = ({listOfMovies, onMovieClick}: MovieGridProps) => {
    if (listOfMovies.length === 0) {
        return <div className="no-movies">Aucun film trouvé</div>;
    }

    return(
        <div className="movie-grid">
            {listOfMovies.map((movie: Movie, index: number) => 
                <MovieCard 
                    key={`${movie.id}-${movie.title}-${movie.year}-${index}`}
                    movie={movie}
                    onClick={() => onMovieClick(movie)}
                />
            )} 
        </div>
    )
}

export default MovieGrid;