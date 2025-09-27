import axios from 'axios'

export const httpClient = axios.create({
    baseURL: 'https://api.tvmaze.com',
    timeout: 10000
})
