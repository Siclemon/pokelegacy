import { SPECIES } from '@/data/species'
import type { SkillName, Species, SpeciesId } from '@/types'

export class Pokemon {
    speciesId: SpeciesId
    level: number
    xp: number
    happiness: number
    skillsWeights: [number, number]

    constructor(id: SpeciesId) {
        this.speciesId = id
        this.level = 1
        this.xp = 0
        this.happiness = 25
        this.skillsWeights = [0.5, 0.2]
    }

    get species(): Species {
        return SPECIES[this.speciesId]
    }

    get unusedSkillWeight(): number {
        return 1 - (this.skillsWeights[0] + this.skillsWeights[1])
    }

    get gatheringCapacity(): number {
        return this.getSkillWeight('gathering') + this.unusedSkillWeight / 2.5
    }

    getSkillWeight(skill: SkillName): number {
        return this.skillsWeights[this.species.skills.indexOf(skill)] ?? 0
    }
}
