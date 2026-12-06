import type { Species } from '@/types'

export const SPECIES = {
    420: {
        id: 420,
        name: 'Cherubi',
        skills: ['farming', 'smell'],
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
            hype: {
                min: 4,
                max: 8,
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
            hype: {
                min: 4,
                max: 8,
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
        evolution: 191,
    },
    532: {
        id: 532,
        name: 'Timburr',
        skills: ['building', 'moving'],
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
            hype: {
                min: 4,
                max: 8,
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
            hype: {
                min: 4,
                max: 8,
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
    },
} satisfies Record<number, Species>
