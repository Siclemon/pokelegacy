import type { Species } from '@/types'

export const SPECIES = {
    420: {
        id: 420,
        name: 'Cherubi',
        skills: ['farming', 'gathering'],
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
                max: 8,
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
} satisfies Record<number, Species>
