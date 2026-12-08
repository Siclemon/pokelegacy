import { SPECIES } from "@/data/species";
import type { Species, SpeciesId } from "@/types";
import { randomInt } from "@/utils";

export class WildPokemon {
    speciesId: SpeciesId
    power: number
    health: number
    spawnThreshold: number

    constructor(speciesId: SpeciesId) {
        this.speciesId = speciesId
        this.power = this.species.wildStats!.power
        this.health = this.species.wildStats!.health
        this.spawnThreshold = randomInt(20, 80)
    }

    get species(): Species {
        return SPECIES[this.speciesId]
    }
}