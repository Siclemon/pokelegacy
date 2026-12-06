import { SPECIES } from '@/data/species'
import type { SpeciesId } from '@/types'

export class Pokemon {
    speciesId: SpeciesId
    level: number
    xp: number
    happiness: number

    constructor(id: SpeciesId) {
        this.speciesId = id
        this.level = 1
        this.xp = 0
        this.happiness = 25
    }

    get species() {
        return SPECIES[this.speciesId]
    }
}
