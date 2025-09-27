export class Show {
    constructor({
                    id, name, language, genres, rating, premiered, status, image, url, officialSite, summary
                }) {
        this.id = id
        this.name = name
        this.language = language
        this.genres = Array.isArray(genres) ? genres : []
        this.rating = rating?.average ?? null
        this.premiered = premiered ?? ''
        this.status = status ?? ''
        this.image = image ?? null
        this.site = officialSite || url || ''
        this.summary = summary ?? ''
    }
}
