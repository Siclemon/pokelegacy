import { Pokemon } from '@/classes/Pokemon'
import { Tile } from '@/classes/Tile'
import { WildPokemon } from '@/classes/WildPokemon'
import { BIOMES } from '@/data/biomes'
import { SPECIES } from '@/data/species'
import type { BiomeName, ResourceName, SpeciesId, TransportRoute } from '@/types'
import { getAdjacentCoordinates, randomElement, remove, toTileKey } from '@/utils'
import { defineStore } from 'pinia'
import { ref, watch } from 'vue'

const TRANSPORT_RATE = 0.05
const SPAWN_INTERVAL = 200

export const useGameStore = defineStore('game', () => {
    const map = ref<Map<string, Tile>>(new Map())
    const minCoordinates = ref<{ x: number; y: number }>({ x: 1, y: 1 })

    const draggedSpeciesId = ref<SpeciesId | null>(null)
    const availablePokemonPool = ref<SpeciesId[]>([532])
    const wildPokemonPool = ref<SpeciesId[]>([610])
    const backlogPokemonPool = ref<SpeciesId[]>([])
    const newPokemon = ref<{ speciesId: SpeciesId; tile: Tile } | null>(null)

    const running = ref<boolean>()
    let gameLoopId = 0
    let gameLoopCounter = 0

    const debug = ref<Pokemon | Tile | WildPokemon | null>(null)

    // ======================== TILES ========================
    function createTile(
        x: number,
        y: number,
        biome: BiomeName,
        wild: boolean,
        pokemon?: WildPokemon,
    ) {
        map.value.set(toTileKey(x, y), new Tile(x, y, BIOMES[biome], wild, pokemon))
    }

    function createWildTile(x: number, y: number, biome: BiomeName) {
        const wildPoolSize = wildPokemonPool.value.length
        if (wildPoolSize === 0) return createTile(x, y, biome, true)
        let pokemon: WildPokemon | undefined = undefined
        if (Math.random() < wildPoolSize / 10) {
            const speciesId = randomElement(wildPokemonPool.value)
            pokemon = new WildPokemon(speciesId)
            remove(wildPokemonPool.value, speciesId)
        }
        createTile(x, y, biome, true, pokemon)
    }

    function getTile(x: number, y: number): Tile | undefined {
        return map.value.get(toTileKey(x, y))
    }
    function getAdjacentTiles(tile: Tile): Tile[] {
        const adjacentTiles: Tile[] = []
        const adjacentCoordinates = getAdjacentCoordinates(tile.x, tile.y)
        for (const adj of adjacentCoordinates) {
            const adjacentTile: Tile | undefined = getTile(adj.x, adj.y)
            if (!adjacentTile) continue
            adjacentTiles.push(adjacentTile)
        }
        return adjacentTiles
    }

    function generateBorderTiles() {
        for (const tile of map.value.values())
            if (tile.state.status === 'explored') generateAdjacentTiles(tile)
    }

    function generateAdjacentTiles(tile: Tile) {
        const adjacentCoordinates = getAdjacentCoordinates(tile.x, tile.y)
        for (const adj of adjacentCoordinates) {
            const adjacentTile: Tile | undefined = getTile(adj.x, adj.y)
            if (adjacentTile) continue
            createWildTile(adj.x, adj.y, Math.random() < 0.3 ? 'forest' : 'prairie')
            if (adj.x < minCoordinates.value.x) minCoordinates.value.x = adj.x
            if (adj.y < minCoordinates.value.y) minCoordinates.value.y = adj.y
        }
    }

    // ======================= POKEMON =======================
    function movePokemon(speciesId: SpeciesId, x: number, y: number) {
        const newTile = getTile(x, y)
        if (!newTile || !newTile.canAcceptPokemon(speciesId)) return
        const oldTile = findPokemon(speciesId)
        if (!oldTile) return
        const pokemon = oldTile.removePokemon(speciesId)
        if (!pokemon) return
        newTile.pokemon.push(pokemon)
        if (pokemon.species.skills.includes('transport')) {
            const route = findTransportRoute(speciesId)
            if (!route) return
            route.origin = toTileKey(newTile.x, newTile.y)
            route.destination = toTileKey(newTile.x, newTile.y)
        }
    }

    function findPokemon(speciesId: SpeciesId): Tile | undefined {
        for (const tile of map.value.values())
            if (tile.pokemon.some((pokemon) => pokemon.speciesId === speciesId)) return tile
        return undefined
    }

    function getPokemon(speciesId: SpeciesId): Pokemon | undefined {
        return findPokemon(speciesId)?.pokemon.find((poke) => poke.speciesId === speciesId)
    }

    function addPokemon(speciesId: SpeciesId, x: number, y: number) {
        const destination = getTile(x, y)
        if (!destination) return
        addPokemonToTile(speciesId, destination)
    }

    function addPokemonToTile(speciesId: SpeciesId, tile: Tile) {
        if (!tile.canAcceptPokemon(speciesId) || findPokemon(speciesId)) return
        tile.pokemon.push(new Pokemon(speciesId))
    }

    function updatePokemonSkillWeight(speciesId: SpeciesId, skillIndex: 0 | 1, newWeight: number) {
        const pokemon = getPokemon(speciesId)
        if (!pokemon) return
        pokemon.updateSkillWeight(skillIndex, newWeight)
    }

    // ======================== LOOP ========================
    watch(running, () => {
        if (running.value)
            gameLoopId = window.setInterval(() => {
                gameLoopCounter++
                tick()
            }, 1000)
        else clearInterval(gameLoopId)
    })

    function tick() {
        tickTiles()
        feedAllPokemon()
        if (gameLoopCounter % SPAWN_INTERVAL === 0) trySpawningPokemon()
        transportResources()
    }

    function tickTiles() {
        for (const tile of map.value.values()) {
            const tileState = tile.state.status
            tile.tick()
            if (tileState !== tile.state.status) generateAdjacentTiles(tile)
            if (tile.wildPokemon?.isDefeated) {
                const speciesId = tile.wildPokemon.speciesId
                tile.wildPokemon = undefined
                availablePokemonPool.value.push(speciesId)
            }
        }
    }

    function feedAllPokemon() {
        const stillHungry: { pokemon: Pokemon; tile: Tile; hunger: number }[] = []
        for (const tile of map.value.values())
            for (const pokemon of tile.pokemon) {
                const needed = pokemon.eat
                const eaten = pokemon.feed(tile.useResource('foodBasic', needed))
                if (eaten < needed) stillHungry.push({ pokemon, tile, hunger: needed - eaten })
            }

        for (const hungry of stillHungry) {
            const pokemon = hungry.pokemon
            let needed = hungry.hunger
            const adjacentTiles = getAdjacentTiles(hungry.tile)
            for (const neighboringTile of adjacentTiles) {
                const eaten = pokemon.feed(neighboringTile.useResource('foodBasic', needed))
                needed -= eaten
                if (needed <= 0) break
            }
        }
    }

    function transportResources() {
        for (const route of transportRoutes.value) {
            if (
                !route.resource ||
                route.origin == route.destination ||
                route.transporter.getSkillWeight('transport') <= 0
            )
                continue
            const origin = map.value.get(route.origin)
            const destination = map.value.get(route.destination)
            if (!origin || !destination)
                throw new Error(
                    'Invalid origin or destination ' + route.origin + ' → ' + route.destination,
                )
            const availableStorage = destination.getAvailableStorageForType(route.resource)
            if (availableStorage <= 0) continue
            const toTransport = Math.min(
                availableStorage,
                route.transporter.getEfficiency('transport') * TRANSPORT_RATE,
            )
            const transported = origin.takeResource(route.resource, toTransport)
            destination.resources[route.resource].push(...transported)
            destination.resources[route.resource].sort((a, b) => b.age - a.age)
        }
    }

    // ======================== Spawning ========================

    function trySpawningPokemon() {
        if (newPokemon.value) return
        if (Math.random() > 0.5) return
        const speciesId = randomElement(availablePokemonPool.value)
        if (!speciesId) return
        const targetTile = findSpawnableTile(speciesId)
        if (!targetTile) return
        newPokemon.value = { speciesId: speciesId, tile: targetTile }
    }

    function findSpawnableTile(speciesId: SpeciesId): Tile | undefined {
        const tileCandidates = [...map.value.values()].filter(
            (tile) =>
                tile.matchesPreferences(SPECIES[speciesId].preferences) &&
                tile.matchesConstraints(speciesId) &&
                tile.get('foodBasic') >= 3,
        )
        return randomElement(tileCandidates)
    }

    function acceptNewPokemon() {
        if (!newPokemon.value) return
        const { speciesId, tile } = newPokemon.value
        if (!tile.hasRoom) return
        addPokemonToTile(speciesId, tile)
        remove(availablePokemonPool.value, speciesId)
        newPokemon.value = null
        if (backlogPokemonPool.value.length)
            availablePokemonPool.value.push(randomElement(backlogPokemonPool.value))
    }

    function rejectNewPokemon() {
        if (!newPokemon.value) return
        remove(availablePokemonPool.value, newPokemon.value.speciesId)
        backlogPokemonPool.value.push(newPokemon.value.speciesId)
        newPokemon.value = null
    }

    // ======================== TRANSPORT ROUTES ========================

    const transportRoutes = ref<TransportRoute[]>([])
    const updatingTransportRouteId = ref<SpeciesId | null>(null)
    const clickableTiles = ref<Set<Tile>>(new Set())

    function newTransportRoute(pokemon: Pokemon, tile: Tile): TransportRoute {
        const newRoute = {
            transporter: pokemon,
            origin: toTileKey(tile.x, tile.y),
            destination: toTileKey(tile.x, tile.y),
            resource: undefined,
        }
        transportRoutes.value.push(newRoute)
        return newRoute
    }

    function findTransportRoute(speciesId: SpeciesId): TransportRoute | undefined {
        return transportRoutes.value.find((route) => route.transporter.speciesId === speciesId)
    }

    function choseRouteDestination(pokemon: Pokemon, tile: Tile) {
        if (!findTransportRoute(pokemon.speciesId)) newTransportRoute(pokemon, tile)
        updatingTransportRouteId.value = pokemon.speciesId
        const adjacentTiles = getAdjacentTiles(tile)
        const possibleDestinations = adjacentTiles.filter(
            (tile) => tile.state.status === 'explored',
        )
        possibleDestinations.forEach((tile) => {
            clickableTiles.value.add(tile)
            tile.clickable = true
        })
    }

    function pickRouteDestination(tile: Tile) {
        if (!updatingTransportRouteId.value) return
        const route = findTransportRoute(updatingTransportRouteId.value)
        if (!route) return
        route.destination = toTileKey(tile.x, tile.y)
        updatingTransportRouteId.value = null
        clickableTiles.value.forEach((tile) => {
            clickableTiles.value.delete(tile)
            tile.clickable = false
        })
    }

    function updateRouteResource(pokemon: Pokemon, resourceName: ResourceName, tile: Tile) {
        const route = findTransportRoute(pokemon.speciesId) ?? newTransportRoute(pokemon, tile)
        if (!route) return
        route.resource = resourceName
    }

    return {
        map,
        draggedSpeciesId,
        running,
        minCoordinates,
        wildPokemonPool,
        availablePokemonPool,
        debug,
        newPokemon,
        getTile,
        createTile,
        generateBorderTiles,
        generateAdjacentTiles,
        addPokemon,
        movePokemon,
        findPokemon,
        updatePokemonSkillWeight,
        tick,
        acceptNewPokemon,
        rejectNewPokemon,
        choseRouteDestination,
        pickRouteDestination,
        transportRoutes,
        updateRouteResource,
        findTransportRoute,
    }
})
