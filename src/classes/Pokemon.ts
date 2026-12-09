import { SPECIES } from '@/data/species'
import type { SkillName, Species, SpeciesId } from '@/types'
import { Precise } from './Precise'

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
        this.happiness = 0.25
        this.skillsWeights = [0.3, 0.3]
        this.hunger = 0
        this.power = this.species.power
        this.health = this.maxHealth = this.species.health
    }

    get species(): Species {
        return SPECIES[this.speciesId]
    }

    get unusedSkillWeight(): number {
        return this.workEfficiency * (1 - (this.skillsWeights[0] + this.skillsWeights[1]))
    }

    get gatheringCapacity(): number {
        return (
            this.workEfficiency * (this.getSkillPower('gathering') + this.unusedSkillWeight / 2.5)
        )
    }

    get exploringCapacity(): number {
        return this.workEfficiency * (this.getSkillPower('exploration') + 1)
    }

    get combatCapacity(): number {
        return this.workEfficiency * (((this.getSkillPower('combat') + 1) / 10) * this.power)
    }

    get canWork(): boolean {
        return this.hunger < 1
    }

    get workEfficiency(): number {
        return this.canWork ? 1 + (this.happiness - 0.25) : 0
    }

    getSkillWeight(skill: SkillName): number {
        return this.skillsWeights[this.species.skills.indexOf(skill)] ?? 0
    }

    getSkillPower(skill: SkillName): number {
        return this.getSkillWeight(skill) * (1 + this.level / 10)
    }

    tick() {
        console.log(this.hunger)
        console.log(`mon calcul renvois: ${Precise.additionCapped({ min: 0, max: 1 }, this.hunger, 0.02)}`)

        // console.log(this.hunger + Precise.additionCapped({ min: 0, max: 1 }, this.hunger, 0.02))
        this.hunger = Precise.additionCapped({ min: 0, max: 1 }, this.hunger, 0.02)
        this.hunger = Number(this.hunger.toFixed(2))
        console.log(+this.hunger.toFixed(2))
        console.log(`ce salopard (${this.species.name}) à sotcké: ${this.hunger}`)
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
