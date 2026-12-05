import { SPECIES } from '@/data/species'

export class Pokemon {
    id: keyof typeof SPECIES
    level: number
    xp: number

    constructor(id: keyof typeof SPECIES) {
        this.id = id
        this.level = 1
        this.xp = 0
    }

    get species() {
        return SPECIES[this.id]
    }
}
