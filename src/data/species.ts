import type { Species } from '@/types'

export const SPECIES = {
    420: {
        id: 420,
        name: 'Cherubi',
        skills: ['farming', 'scent'],
        ability: 'idk',
        mobility: 'walk',
        preferences: {
            heat: {
                min: 4,
                max: 8,
            },
            brightness: {
                min: 6,
                max: 10,
            },
            smell: {
                min: 6,
                max: 10,
            },
            vegetation: {
                min: 4,
                max: 8,
            },
            humidity: {
                min: 4,
                max: 8,
            },
        },
        power: 0.5,
        health: 5,
        body: 11,
        evolution: 421,
    },
    190: {
        id: 190,
        name: 'Aipom',
        skills: ['gathering', 'exploration'],
        ability: 'idk',
        mobility: 'walk',
        preferences: {
            heat: {
                min: 3,
                max: 8,
            },
            brightness: {
                min: 3,
                max: 9,
            },
            smell: {
                min: 4,
                max: 10,
            },
            vegetation: {
                min: 4,
                max: 8,
            },
            humidity: {
                min: 3,
                max: 7,
            },
        },
        power: 0.5,
        health: 5,
        body: 6,
        evolution: 191,
    },
    532: {
        id: 532,
        name: 'Timburr',
        skills: ['building', 'transport'],
        ability: 'idk',
        mobility: 'walk',
        preferences: {
            heat: {
                min: 3,
                max: 8,
            },
            brightness: {
                min: 3,
                max: 10,
            },
            smell: {
                min: 3,
                max: 10,
            },
            vegetation: {
                min: 4,
                max: 8,
            },
            humidity: {
                min: 0,
                max: 10,
            },
        },
        power: 0.5,
        health: 5,
        body: 12,
        evolution: 533,
    },
    335: {
        id: 335,
        name: 'Zangoose',
        skills: ['cut', 'combat'],
        ability: 'idk',
        mobility: 'walk',
        preferences: {
            heat: {
                min: 2,
                max: 8,
            },
            brightness: {
                min: 0,
                max: 10,
            },
            smell: {
                min: 1,
                max: 10,
            },
            vegetation: {
                min: 4,
                max: 8,
            },
            humidity: {
                min: 2,
                max: 8,
            },
        },
        power: 0.5,
        health: 5,
        body: 6,
    },
    610: {
        id: 610,
        name: 'Axew',
        skills: ['cut', 'chief'],
        ability: 'idk',
        mobility: 'walk',
        preferences: {
            heat: {
                min: 2,
                max: 8,
            },
            brightness: {
                min: 0,
                max: 10,
            },
            smell: {
                min: 1,
                max: 10,
            },
            vegetation: {
                min: 0,
                max: 10,
            },
            humidity: {
                min: 2,
                max: 8,
            },
        },
        power: 0.5,
        health: 5,
        body: 6,
        wildStats: {
            biomes: ['prairie', 'forest'],
        },
    },
} satisfies Record<number, Species>

/**
 * TO ADD (maybe)
 * larveyette   farming     cut
 * mélo         music       synchronize
 * marcacrin    dig         cold
 * phanpy       dig         gather?
 * nénupiot     farming     water       (then dancing ability? if a pokemon is dancing on an adjacent tile, then he dances too? or this for oricorio?)
 * cacnea       farming     combat
 * balbuto      dig         synchronize
 * écrapince    water       combat
 * morphéo      weather     *
 * tropius      farming
 * korillon     music
 * crikzik      cut         music
 * keunotor     cut
 * pijako       music       chief
 * blizzi       farming     cold(/weather??)
 * hélionceau   fire/heat   chief
 * cabriolaine  farming
 * charbi       fire        dig
 * hexadron     combat      chief
 * compagnol
 * selutin      dig         cooking
 * forgerette   building
 */
