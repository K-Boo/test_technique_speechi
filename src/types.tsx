
type movieType = "movie" | "series" | 'episode';

export type Movie = {
    id: string,
    title: string,
    year: number,
    posterPath?: string | null
}

export type OmdbRawMovieDataBySearch = {
    Title: string,
    Year: string,
    imdbID: string,
    Type: movieType,
    Poster: string
}

export type OmdbApiResponse = {
    Search?: OmdbRawMovieDataBySearch[],
    totalResults?: string,
    Response: string,
    Error?: string
}

// Type pour les détails complets d'un film (API avec paramètre i=)
export type MovieDetails = {
    Title: string,
    Year: string,
    Rated: string,
    Released: string,
    Runtime: string,
    Genre: string,
    Director: string,
    Writer: string,
    Actors: string,
    Plot: string,
    Language: string,
    Country: string,
    Awards: string,
    Poster: string,
    Ratings: Array<{
        Source: string,
        Value: string
    }>,
    Metascore: string,
    imdbRating: string,
    imdbVotes: string,
    imdbID: string,
    Type: string,
    DVD: string,
    BoxOffice: string,
    Production: string,
    Website: string,
    Response: string
}