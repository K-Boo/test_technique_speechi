import type { Movie, MovieDetails } from "../types"

interface InfoMovieCardProps {
    movie: Movie;
    movieDetails: MovieDetails | null;
    loadingDetails: boolean;
    onClose: () => void;
}

const InfoMovieCard = ({movie, movieDetails, loadingDetails, onClose}: InfoMovieCardProps) => {
    return(
        <div className="info-movie-overlay" onClick={onClose}>
            <div className="info-movie-card" onClick={(e) => e.stopPropagation()}>
                <button className="close-button" onClick={onClose}>×</button>
                
                {loadingDetails ? (
                    <div className="loading-details">
                        <div className="loading-spinner"></div>
                        <p>Chargement des détails...</p>
                    </div>
                ) : (
                    <>
                        {/* Affiche du film */}
                        <div className="movie-poster-section">
                            {movieDetails?.Poster && movieDetails.Poster !== 'N/A' ? (
                                <img 
                                    src={movieDetails.Poster} 
                                    alt={`Affiche de ${movieDetails.Title}`}
                                    className="info-movie-poster"
                                />
                            ) : (
                                <div className="no-poster-large">
                                    <span>Aucune affiche disponible</span>
                                </div>
                            )}
                        </div>

                        {/* Détails du film */}
                        <div className="info-movie-details">
                            <h2 className="info-movie-title">{movieDetails?.Title || movie.title}</h2>
                            
                            <div className="movie-meta">
                                <span className="movie-year"> {movieDetails?.Year || movie.year}</span>
                                {movieDetails?.Rated && movieDetails.Rated !== 'N/A' && (
                                    <span className="movie-rated"> {movieDetails.Rated}</span>
                                )}
                                {movieDetails?.Runtime && movieDetails.Runtime !== 'N/A' && (
                                    <span className="movie-runtime"> {movieDetails.Runtime}</span>
                                )}
                            </div>

                            {/* Notes et évaluations */}
                            <div className="movie-ratings">
                                {movieDetails?.imdbRating && movieDetails.imdbRating !== 'N/A' && (
                                    <div className="rating">
                                        <strong> IMDb:</strong> {movieDetails.imdbRating}/10
                                    </div>
                                )}
                                {movieDetails?.Metascore && movieDetails.Metascore !== 'N/A' && (
                                    <div className="rating">
                                        <strong> Metascore:</strong> {movieDetails.Metascore}/100
                                    </div>
                                )}
                            </div>

                            {/* Informations principales */}
                            <div className="movie-info-grid">
                                {movieDetails?.Genre && movieDetails.Genre !== 'N/A' && (
                                    <div className="info-item">
                                        <strong> Genre:</strong> {movieDetails.Genre}
                                    </div>
                                )}
                                {movieDetails?.Director && movieDetails.Director !== 'N/A' && (
                                    <div className="info-item">
                                        <strong> Réalisateur:</strong> {movieDetails.Director}
                                    </div>
                                )}
                                {movieDetails?.Writer && movieDetails.Writer !== 'N/A' && (
                                    <div className="info-item">
                                        <strong> Scénario:</strong> {movieDetails.Writer}
                                    </div>
                                )}
                                {movieDetails?.Actors && movieDetails.Actors !== 'N/A' && (
                                    <div className="info-item">
                                        <strong> Acteurs:</strong> {movieDetails.Actors}
                                    </div>
                                )}
                                {movieDetails?.Released && movieDetails.Released !== 'N/A' && (
                                    <div className="info-item">
                                        <strong> Sortie:</strong> {movieDetails.Released}
                                    </div>
                                )}
                                {movieDetails?.Country && movieDetails.Country !== 'N/A' && (
                                    <div className="info-item">
                                        <strong> Pays:</strong> {movieDetails.Country}
                                    </div>
                                )}
                                {movieDetails?.Language && movieDetails.Language !== 'N/A' && (
                                    <div className="info-item">
                                        <strong> Langue:</strong> {movieDetails.Language}
                                    </div>
                                )}
                            </div>

                            {/* Synopsis */}
                            {movieDetails?.Plot && movieDetails.Plot !== 'N/A' && (
                                <div className="movie-plot">
                                    <h3> Synopsis</h3>
                                    <p>{movieDetails.Plot}</p>
                                </div>
                            )}

                            {/* Récompenses */}
                            {movieDetails?.Awards && movieDetails.Awards !== 'N/A' && (
                                <div className="movie-awards">
                                    <h3> Récompenses</h3>
                                    <p>{movieDetails.Awards}</p>
                                </div>
                            )}

                            {/* Box Office */}
                            {movieDetails?.BoxOffice && movieDetails.BoxOffice !== 'N/A' && (
                                <div className="movie-boxoffice">
                                    <strong> Box Office:</strong> {movieDetails.BoxOffice}
                                </div>
                            )}
                        </div>
                    </>
                )}
            </div>
        </div>
    )
}

export default InfoMovieCard;
