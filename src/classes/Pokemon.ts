import { SPECIES } from '@/data/species'
import type {
    SkillEfficiency,
    SkillName,
    Species,
    SpeciesId,
    TileStatName,
    TileStatNameNoHype,
} from '@/types'
import { clamp, incrementTowards } from '@/utils'

const DEFAULT_HAPPINESS = 0.25
const HAPPINESS_RATE = 0.002
const HAPPINESS_LOSS_FROM_TILE = 0.04
const HAPPINESS_GAIN_FROM_TILE = 0.03
const PASSIVE_GATHERING_RATE = 0.4
const COMBAT_CAPACITY_MULTIPLIER = 0.1
const HUNGER_RATE = 0.02
const EATING_RATE = 0.02
const DEFAULT_SKILLS_WEIGHTS: [number, number] = [0.3, 0.3]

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
    discontent: number

    constructor(id: SpeciesId) {
        this.speciesId = id
        this.level = 1
        this.xp = 0
        this.happiness = DEFAULT_HAPPINESS
        this.skillsWeights = [...DEFAULT_SKILLS_WEIGHTS]
        this.hunger = 0
        this.power = this.species.power
        this.health = this.maxHealth = this.species.health
        this.discontent = 0
    }

    get species(): Species {
        return SPECIES[this.speciesId]
    }

    get unusedSkillWeight(): number {
        return 1 - (this.skillsWeights[0] + this.skillsWeights[1])
    }

    getEfficiency(skill: SkillEfficiency): number {
        switch (skill) {
            case 'gathering':
                return (
                    this.workEfficiency *
                    (this.getSkillPower('gathering') +
                        this.unusedSkillWeight * PASSIVE_GATHERING_RATE)
                )

            case 'exploration':
                return this.workEfficiency * (this.getSkillPower('exploration') + 1)

            case 'combat':
                return (
                    this.workEfficiency *
                    ((this.getSkillPower('combat') + 1) * COMBAT_CAPACITY_MULTIPLIER * this.power)
                )

            default:
                return this.workEfficiency * this.getSkillPower(skill)
        }
    }

    get workEfficiency(): number {
        return 1 + (this.happiness - DEFAULT_HAPPINESS)
    }

    getSkillWeight(skill: SkillName): number {
        return this.skillsWeights[this.species.skills.indexOf(skill)] ?? 0
    }

    getSkillPower(skill: SkillName): number {
        return this.getSkillWeight(skill) * (0.9 + this.level / 10)
    }

    tick(tileStats: Record<TileStatName, number>) {
        this.updateHappiness(tileStats)
        this.updateDiscontent()
        this.hunger = Math.min(this.hunger + HUNGER_RATE, 1)
    }

    get eat(): number {
        return clamp(EATING_RATE, this.hunger, EATING_RATE * 5)
    }

    feed(quantity: number): number {
        const eaten = Math.min(this.hunger, quantity)
        this.hunger -= eaten
        return eaten
    }

    updateHappiness(tileStats: Record<TileStatName, number>) {
        this.happiness = incrementTowards(
            this.happiness,
            clamp(0, DEFAULT_HAPPINESS + this.getHappinessModifier(tileStats), 1),
            HAPPINESS_RATE,
        )
    }

    getHappinessModifier(tileStats: Record<TileStatName, number>): number {
        let happinessModifier = -this.hunger
        for (const [stat, value] of Object.entries(tileStats) as [TileStatName, number][]) {
            if (stat === 'hype') continue
            happinessModifier += this.computePreferenceMatching(stat, value)
        }
        return happinessModifier
    }

    computePreferenceMatching(statName: TileStatNameNoHype, value: number): number {
        const prefs = this.species.preferences[statName]
        if (value > prefs.max) return -(value - prefs.max) * HAPPINESS_LOSS_FROM_TILE
        if (value < prefs.min) return -(prefs.min - value) * HAPPINESS_LOSS_FROM_TILE
        return HAPPINESS_GAIN_FROM_TILE
    }

    updateDiscontent() {
        if (this.happiness >= DEFAULT_HAPPINESS && this.discontent > 0) this.discontent = Math.max(0, this.discontent - 0.05)
        else if (this.happiness < DEFAULT_HAPPINESS) {
            this.discontent += ((DEFAULT_HAPPINESS - this.happiness) / 1.4) ** 2
        }
    }

    updateSkillWeight(skillIndex: 0 | 1, newWeight: number) {
        this.skillsWeights[skillIndex] = newWeight
        const otherSkillIndex = skillIndex === 0 ? 1 : 0

        if (newWeight + this.skillsWeights[otherSkillIndex] > 1)
            this.skillsWeights[otherSkillIndex] = 1 - newWeight
    }
}
