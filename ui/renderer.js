// Import analytical calculation metrics from your active logic service pipelines
import {
    deleteMovie,
    toggleMovieStatus,
    getTotalMovies,
    getWatchedMovies,
    getUnwatchedMovies,
    getAverageRating
} from "../services/movieServices.js";

// Grab DOM elements where HTML content must be injected
const movieList = document.getElementById("movieList");
let refreshCallback = null;

// Sets up a channel to run the main refresh logic inside main.js when list states shift
export function setRefreshCallback(callback) {
    refreshCallback = callback;
}

// Sweeps old node trees, loops target data, maps nodes to cards and paints dashboard sections
export function renderMovieList(movies) {
    // Clear out container contents before appending current list matches
    movieList.innerHTML = "";

    // Guard Clause: Display visual message if search parameters yield empty arrays
    if (movies.length === 0) {
        movieList.innerHTML = "<h3 style='grid-column: 1/-1; text-align: center; color: gray;'>No movies found.</h3>";
        updateStatistics(); // Keep dashboard cards updated even when lists return empty
        return;
    }

    // Loop through filtered results, construct programmatic UI card components, and append to the section
    movies.forEach(movie => {
        movieList.appendChild(createMovieCard(movie));
    });

    // Fire dashboard totals counter configuration sync
    updateStatistics();
}

/**
 * Movie Card UI Factory Element Generator
 * Builds out operational code chunks programmatically to keep element bindings active 
 * without risky innerHTML string rewrites or losing attached event loops.
 */
function createMovieCard(movie) {
    const card = document.createElement("div");
    card.className = "movie-card";

    // Set layout structure containing context items matching data structures
    card.innerHTML = `
        <h3>${movie.title}</h3>
        <p><strong>Genre:</strong> ${movie.genre}</p>
        <p><strong>Year:</strong> ${movie.year}</p>
        <p><strong>Rating:</strong> ⭐ ${movie.rating}/10</p>
        <p><strong>Status:</strong> ${movie.watched ? "✅ Watched" : "⏳ Plan to Watch"}</p>
        <button class="toggle-btn">${movie.watched ? "Mark Unwatched" : "Mark Watched"}</button>
        <button class="delete-btn" style="background: #b20710; margin-top: 5px;">Delete</button>
    `;

    // Connect individual watched toggles directly to internal identity tracks
    card.querySelector(".toggle-btn").addEventListener("click", () => {
        toggleMovieStatus(movie.id);
        if (refreshCallback) refreshCallback(); // Triggers app re-render
    });

    // Connect element removal links directly to internal identity tracks
    card.querySelector(".delete-btn").addEventListener("click", () => {
        deleteMovie(movie.id);
        if (refreshCallback) refreshCallback(); // Triggers app re-render
    });

    return card;
}

// Pulls calculations from analytics blocks and replaces text inside index layout positions
function updateStatistics() {
    document.getElementById("totalMovies").textContent = getTotalMovies();
    document.getElementById("watchedMovies").textContent = getWatchedMovies();
    document.getElementById("unwatchedMovies").textContent = getUnwatchedMovies();
    document.getElementById("averageRating").textContent = getAverageRating();
}