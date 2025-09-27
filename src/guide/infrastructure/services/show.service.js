import { httpClient } from './http-client.service'
import { ShowAssembler } from '../../application/assemblers/show.assembler'

export class ShowService {
    async findAll() {
        const { data } = await httpClient.get('/shows?page=1')
        return ShowAssembler.listToResources(data)
    }
}
