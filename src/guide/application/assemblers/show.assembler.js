import { ShowResponse } from '../../domain/model/show.response'
import { Show } from '../../domain/model/show.entity'
import { ShowResource } from '../../domain/model/show.resource'

export class ShowAssembler {
    static toEntity(resp) {
        return new Show(new ShowResponse(resp))
    }
    static toResource(entity) {
        return new ShowResource(entity)
    }
    static listToResources(list = []) {
        return list.map(item => this.toResource(this.toEntity(item)))
    }
}
