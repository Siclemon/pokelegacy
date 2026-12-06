import { SPECIES } from '@/data/species'

export class Pokemon {
    speciesId: keyof typeof SPECIES
    level: number
    xp: number
    happiness: number

    constructor(id: keyof typeof SPECIES) {
        this.speciesId = id
        this.level = 1
        this.xp = 0
        this.happiness = 25
    }

    get species() {
        return SPECIES[this.speciesId]
    }
}
