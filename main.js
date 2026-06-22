// Step 1: Import core controller dependencies from the orchestration service and ui engine layers
import { createMovie, searchMovies } from "./services/movieServices.js";
import { renderMovieList, setRefreshCallback } from "./ui/renderer.js";

// Step 2: Grab references to all necessary UI input nodes for capturing events and values
const form = document.getElementById("movieForm");
const titleInput = document.getElementById("title");
const genreInput = document.getElementById("genre");
const yearInput = document.getElementById("year");
const ratingInput = document.getElementById("rating");
const watchedInput = document.getElementById("watched");

// Grab filter and modification inputs
const searchInput = document.getElementById("searchInput");
const genreFilter = document.getElementById("genreFilter");
const statusFilter = document.getElementById("statusFilter");
const sortSelect = document.getElementById("sortMovies");

/**
 * Step 3: Central UI Sync Handler
 * Reads current values from search inputs/dropdowns, requests a computed matching array 
 * from the data services layer, and updates the screen layout completely.
 */
function refreshMovies() {
    const query = searchInput.value;
    const genre = genreFilter.value;
    const status = statusFilter.value;
    const sortBy = sortSelect.value;

    // Fetch matching data slice and push directly into visual render components
    const computedMovies = searchMovies(query, genre, status, sortBy);
    renderMovieList(computedMovies);
}

// Step 4: Hook into the form submission pipeline
form.addEventListener("submit", (e) => {
    // Intercept standard browser page-reload routines
    e.preventDefault();

    // Call service layer method to build a structured movie data instance and push to memory store
    createMovie(
        titleInput.value,
        genreInput.value,
        yearInput.value,
        ratingInput.value,
        watchedInput.checked
    );

    // Wipe input form values clean for subsequent user interactions
    form.reset();
    
    // Refresh display view matching new data footprint
    refreshMovies();
});

// Step 5: Assign Event listeners to filters to process view updates character-by-character or selection-by-selection
searchInput.addEventListener("input", refreshMovies);
genreFilter.addEventListener("change", refreshMovies);
statusFilter.addEventListener("change", refreshMovies);
sortSelect.addEventListener("change", refreshMovies);

/**
 * Step 6: Connect Interactive UI Card Event Loops
 * Passes our update routine into the renderer module so card changes (like clicking "Delete")
 * automatically broadcast a screen update request here in the primary manager.
 */
setRefreshCallback(refreshMovies);

// Step 7: Fire initial execution loop to render empty collection placeholders on application load
refreshMovies();