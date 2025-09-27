export class ShowResource {
    constructor({ id, name, language, genres, rating, premiered, status, image, site, summary }) {
        this.id = id
        this.name = name
        this.language = language
        this.genres = genres
        this.rating = rating
        this.premiered = premiered
        this.status = status
        this.image = image
        this.site = site
        this.summary = typeof summary === 'string' ? summary.replace(/<[^>]+>/g, '') : ''
    }
}
