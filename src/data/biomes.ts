import type { Biome, BiomeName } from '@/types'

export const BIOMES: Record<BiomeName, Biome> = {
    prairie: {
        name: 'prairie',
        stats: {
            heat: 5,
            brightness: 5,
            smell: 6,
            vegetation: 4,
            hype: 2,
            humidity: 3,
        },
        constraints: ['walk', 'fly'],
    },
    forest: {
        name: 'forest',
        stats: {
            heat: 4,
            brightness: 4,
            smell: 5,
            vegetation: 8,
            hype: 2,
            humidity: 4,
        },
        constraints: ['walk', 'fly'],
    },
}
