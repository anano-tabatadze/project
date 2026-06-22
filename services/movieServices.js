// Import Data Models and Storage operations
import Movie from "../models/movie.js";
import { getMovies, addMovie, removeMovie, findMovie } from "../data/store.js";

// Instantiates a new movie and records it into our storage collection
export function createMovie(title, genre, year, rating, watched) {
    const movie = new Movie(title, genre, year, rating, watched);
    addMovie(movie);
    return movie;
}

// Routes delete execution directly towards tracking data stores
export function deleteMovie(id) {
    removeMovie(id);
}

// Toggles completion flags on matching targets found inside the dataset
export function toggleMovieStatus(id) {
    const movie = findMovie(id);
    if (movie) {
        movie.toggleWatched();
    }
}

/* --- Analytics & Metrics Calculation Methods --- */

// Returns count of overall tracking list length
export function getTotalMovies() {
    return getMovies().length;
}

// Returns total items matching watched = true criteria
export function getWatchedMovies() {
    return getMovies().filter(m => m.watched).length;
}

// Returns total items matching watched = false criteria
export function getUnwatchedMovies() {
    return getMovies().filter(m => !m.watched).length;
}

// Loops list, compiles rating values and extracts rounded base averages
export function getAverageRating() {
    const list = getMovies();
    if (list.length === 0) return 0;
    const sum = list.reduce((acc, m) => acc + m.rating, 0);
    return (sum / list.length).toFixed(1); // Keeps decimal display uniform
}

/* --- Search Engine, Filtering, and Sorting Routines --- */

export function searchMovies(query, genre, status, sortBy) {
    // Spread array clone guarantees source database remains pure while filtering
    let results = [...getMovies()];

    // Phase A: Apply title search filter if a keyword exists
    if (query) {
        results = results.filter(m => m.title.toLowerCase().includes(query.toLowerCase()));
    }

    // Phase B: Filter by specific genre category selection
    if (genre && genre !== "All") {
        results = results.filter(m => m.genre === genre);
    }

    // Phase C: Filter based on Watched vs Unwatched state checkboxes
    if (status && status !== "All") {
        const checkWatched = (status === "Watched");
        results = results.filter(m => m.watched === checkWatched);
    }

    // Phase D: Sort results array using JavaScript array mutation tools
    if (sortBy === "title") {
        results.sort((a, b) => a.title.localeCompare(b.title)); // String match comparison
    } else if (sortBy === "rating") {
        results.sort((a, b) => b.rating - a.rating); // Numeric high-to-low comparison
    } else if (sortBy === "year") {
        results.sort((a, b) => b.year - a.year); // Date timeline track sequence
    }

    return results;
}