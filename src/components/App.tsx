import { useEffect, useState } from 'react'
import SearchBar from './SearchBar.tsx'
import MovieGrid from './MovieGrid.tsx'
import InfoMovieCard from './InfoMovieCard.tsx'
import type {Movie, OmdbRawMovieDataBySearch, OmdbApiResponse, MovieDetails} from "../types.tsx"
import '../css/App.css'

const App = () => {
    
    const [movies, setMovies] = useState<Movie[]>([]);
    const [titleInputResearch, setTitleInputResearch] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
    const [movieDetails, setMovieDetails] = useState<MovieDetails | null>(null);
    const [loadingDetails, setLoadingDetails] = useState(false);
    
    // Je n'ai pas réussi à faire fonctionner l'import depuis le fichier .env 
    const API_BASE_URL:string = 'https://www.omdbapi.com/?apikey='
    const API_KEY:string = '38235ca6' // à remplacer par votre clef API

    
    useEffect(() => {
        const movieTitle: string = titleInputResearch.trim();
        
        if (!movieTitle) {
            setMovies([]);
            return;
        }

        setLoading(true);
        setError(null);
        
        const apiUrl:string = `${API_BASE_URL}${API_KEY}&s=${movieTitle}`;
        
        fetch(apiUrl)
        .then(response => {
            //console.log('Response status:', response.status);
            //console.log('Response headers:', response.headers);
            
            if (!response.ok) {
                throw new Error(`Erreur HTTP: ${response.status} - ${response.statusText}`);
            }
            
            // Vérifier le type de contenu
            const contentType = response.headers.get('content-type');
            if (!contentType || !contentType.includes('application/json')) {
                throw new Error('La réponse n\'est pas du JSON valide');
            }
            
            return response.json();
        })
        .then((data: OmdbApiResponse) => {
            if (data.Response === 'True' && data.Search) {
                const listOfMovies: Movie[] = data.Search.map((dataMovie: OmdbRawMovieDataBySearch) => ({
                    id: dataMovie.imdbID,
                    title: dataMovie.Title,
                    year: parseInt(dataMovie.Year),
                    posterPath: dataMovie.Poster !== 'N/A' ? dataMovie.Poster : null
                }));
                setMovies(listOfMovies);
            } else {
                setMovies([]);
                setError(data.Error || 'Aucun film trouvé');
            }
        })
        .catch((err: any) => {
            setError('Erreur lors de la recherche: ' + err.message);
            setMovies([]);
        })
        .finally(() => {
            setLoading(false);
        });
        
    }, [titleInputResearch])

    // Fonction pour récupérer les détails d'un film
    const fetchMovieDetails = async (movieId: string) => {
        setLoadingDetails(true);
        setMovieDetails(null);
        
        // url en dur à changer car problème d'import depuis le fichier .env
        const detailsUrl = `${API_BASE_URL}${API_KEY}&i=${movieId}&plot=full`;
        
        try {
            const response = await fetch(detailsUrl);
            if (!response.ok) {
                throw new Error(`Erreur HTTP: ${response.status}`);
            }
            
            const data: MovieDetails = await response.json();
            if (data.Response === 'True') {
                setMovieDetails(data);
            } else {
                setError('Impossible de récupérer les détails du film');
            }
        } catch (err: any) {
            setError('Erreur lors du chargement des détails: ' + err.message);
        } finally {
            setLoadingDetails(false);
        }
    };

    // Fonction pour gérer le clic sur un film
    const handleMovieClick = (movie: Movie | null) => {
        if (movie) {
            setSelectedMovie(movie);
            fetchMovieDetails(movie.id);
        }
    };

    // Fonction pour fermer la modal
    const handleCloseModal = () => {
        setSelectedMovie(null);
        setMovieDetails(null);
    };

    return (
        <div className="app">
            <h1>Recherche de Films</h1>
            <SearchBar parentFunction={setTitleInputResearch}/>
            {loading && <div className="loading">Recherche en cours...</div>}
            {error && <div className="error">{error}</div>}
            <MovieGrid 
                listOfMovies={movies} 
                onMovieClick={handleMovieClick}
            />
            {selectedMovie && (
                <InfoMovieCard 
                    movie={selectedMovie} 
                    movieDetails={movieDetails}
                    loadingDetails={loadingDetails}
                    onClose={handleCloseModal}
                />
            )}
        </div> 
    )
}

export default App
