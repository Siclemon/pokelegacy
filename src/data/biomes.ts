import type { Biome, BiomeName } from '@/types'

export const BIOMES: Record<BiomeName, Biome> = {
    prairie: {
        name: 'prairie',
        stats: {
            heat: 5,
            brightness: 7,
            smell: 6,
            vegetation: 5,
            hype: 2,
            humidity: 5,
        },
        constraints: ['walk', 'fly'],
        gatherable: [{ resource: 'foodBasic', part: 1 }],
    },
    forest: {
        name: 'forest',
        stats: {
            heat: 4,
            brightness: 5,
            smell: 5,
            vegetation: 8,
            hype: 2,
            humidity: 5,
        },
        constraints: ['walk', 'fly'],
        gatherable: [
            { resource: 'foodBasic', part: 0.85 },
            { resource: 'wood', part: 0.15 },
        ],
    },
}
