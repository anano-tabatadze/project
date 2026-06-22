/**
 * Movie Blueprint Model Object
 * Provides a standardized entity contract to structure data attributes safely across memory matrices.
 */
export default class Movie {
    constructor(title, genre, year, rating, watched = false) {
        // Generates an explicit tracking key utilizing epoch timestamps combined with random characters
        this.id = Date.now().toString() + Math.random().toString(36).substr(2, 5);
        this.title = title;
        this.genre = genre;
        this.year = Number(year);       // Typecasting guarantees accurate numeric comparisons
        this.rating = Number(rating);   // Typecasting guards against sorting bugs
        this.watched = watched;
        this.addedAt = new Date();      // Captures creation date metadata automatically
    }

    // Flips state between true/false
    toggleWatched() {
        this.watched = !this.watched;
    }

    // Allows programmatic modifications to ratings limits
    updateRating(newRating) {
        this.rating = Number(newRating);
    }

    // Bulk-modifier function for updating all editable fields at once
    updateMovie(title, genre, year, rating) {
        this.title = title;
        this.genre = genre;
        this.year = Number(year);
        this.rating = Number(rating);
    }

    // Converts full date objects to local runtime context strings
    getAddedDate() {
        return this.addedAt.toLocaleDateString();
    }

    // Clean serialization method ready for eventual LocalStorage database extensions
    toJSON() {
        return {
            id: this.id,
            title: this.title,
            genre: this.genre,
            year: this.year,
            rating: this.rating,
            watched: this.watched,
            addedAt: this.addedAt
        };
    }
}