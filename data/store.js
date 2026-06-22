/**
 * Data Storage Engine
 * Keeps track of our movies array across runtime sessions. Acting as an in-memory database.
 */
const movies = [];

// Exposes primary collection reference safely to caller frameworks
export function getMovies() {
    return movies;
}

// Appends newly generated Movie objects onto our database stack
export function addMovie(movie) {
    movies.push(movie);
}

// Finds entry position matching explicit keys and drops data from matrix arrays via splice
export function removeMovie(id) {
    const index = movies.findIndex(movie => movie.id === id);
    if (index !== -1) {
        movies.splice(index, 1);
    }
}

// Returns matching targeted item without filtering external structural lists
export function findMovie(id) {
    return movies.find(movie => movie.id === id);
}

// Utility routine used for dropping overall array tracks safely back to baseline
export function clearMovies() {
    movies.length = 0;
}
