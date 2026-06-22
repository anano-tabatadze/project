/**
 * Genre Blueprint Model Object
 * standardizes categories for organizational grouping across the wider workspace.
 */
export default class Genre {
    constructor(name, description = " ") {
        this.id = Date.now().toString();
        this.name = name;
        this.description = description;
    }

    // String sanitizer for displaying upper case categorization values uniformly
    getDisplayName() {
        return this.name.toUpperCase();
    }

    // Helper modification logic for category description notes
    updateDescription(newDescription) {
        this.description = newDescription;
    }

    // Clean serialization method
    toJSON() {
        return {
            id: this.id,
            name: this.name,
            description: this.description
        };
    }
}