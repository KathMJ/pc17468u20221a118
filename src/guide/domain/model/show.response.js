export class ShowResponse {
    constructor(raw = {}) {
        this.id = raw.id
        this.name = raw.name
        this.language = raw.language
        this.genres = raw.genres
        this.rating = raw.rating
        this.premiered = raw.premiered
        this.status = raw.status
        this.image = raw.image
        this.url = raw.url           // fallback cuando officialSite no existe
        this.officialSite = raw.officialSite
        this.summary = raw.summary
    }
}
