import { SPECIES } from '@/data/species'
import type { SkillName, Species, SpeciesId } from '@/types'

export class Pokemon {
    speciesId: SpeciesId
    level: number
    xp: number
    happiness: number
    skillsWeights: [number, number]
    hunger: number
    power: number
    health: number
    maxHealth: number

    constructor(id: SpeciesId) {
        this.speciesId = id
        this.level = 1
        this.xp = 0
        this.happiness = 25
        this.skillsWeights = [0.7, 0.0]
        this.hunger = 0
        this.power = this.species.power
        this.health = this.maxHealth = this.species.health
    }

    get species(): Species {
        return SPECIES[this.speciesId]
    }

    get unusedSkillWeight(): number {
        return 1 - (this.skillsWeights[0] + this.skillsWeights[1])
    }

    get gatheringCapacity(): number {
        return this.getSkillPower('gathering') + this.unusedSkillWeight / 2.5
    }

    get exploringCapacity(): number {
        return this.getSkillPower('exploration') + 1
    }

    get combatCapacity(): number {
        return ((this.getSkillPower('combat') + 1) / 10) * this.power
    }

    getSkillWeight(skill: SkillName): number {
        return this.skillsWeights[this.species.skills.indexOf(skill)] ?? 0
    }

    getSkillPower(skill: SkillName): number {
        return this.getSkillWeight(skill) * (1 + this.level / 10)
    }

    tick() {
        this.hunger = Math.min(this.hunger + 0.02, 1)
    }

    get eat(): number {
        return Math.max(this.hunger / 3, 0.02)
    }

    feed(quantity: number): number {
        const eaten = Math.min(this.hunger, quantity)
        this.hunger -= eaten
        return eaten
    }

    updateSkillWeight(skillIndex: 0 | 1, newWeight: number) {
        this.skillsWeights[skillIndex] = newWeight
        const otherSkillIndex = skillIndex == 0 ? 1 : 0

        if (newWeight + this.skillsWeights[otherSkillIndex]! > 1)
            this.skillsWeights[otherSkillIndex] = 1 - newWeight
    }
}
