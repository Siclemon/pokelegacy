<script setup lang="ts">
import { Pokemon } from '@/classes/Pokemon'
import { useGameStore } from '@/stores/game'
import { computed, ref, watch } from 'vue'

const game = useGameStore()
const props = defineProps<{ pokemon: Pokemon; skillIndex: 0 | 1 }>()
const skill = computed(() => props.pokemon.species.skills[props.skillIndex])
const tile = computed(() => game.findPokemon(props.pokemon.speciesId)!)
const value = ref<number>(props.pokemon.skillsWeights[props.skillIndex])
function onInput() {
    game.updatePokemonSkillWeight(props.pokemon.speciesId, props.skillIndex, value.value)
}

watch(
    () => props.pokemon.skillsWeights[props.skillIndex],
    () => {
        value.value = props.pokemon.skillsWeights[props.skillIndex]
    },
)

const emit = defineEmits(['close'])
const transportResourceId = computed(() => `transport-resources-${props.pokemon.speciesId}`)

function choseDestination() {
    emit('close')
    game.choseRouteDestination(props.pokemon, tile.value)
}

const route = computed(() => game.findTransportRoute(props.pokemon.speciesId))
</script>

<template>
    <label
        :for="'skill' + skillIndex"
        class="pokemon__skill"
    >
        {{ skill }}
        <input
            type="range"
            :id="'skill' + skillIndex"
            min="0"
            max="1"
            step="0.01"
            v-model.number="value"
            @input="onInput"
        />
    </label>
    <template v-if="skill === 'transport'">
        <button
            type="button"
            :popovertarget="transportResourceId"
        >
            Resource
        </button>
        <div
            popover="hint"
            :id="transportResourceId"
            class="transport-resources-wrapper"
        >
            <div class="transport-resources">
                <label
                    v-for="(unit, resource) in tile.resources"
                    :key="resource"
                    :for="`${tile.x},${tile.y}-${resource}-transport`"
                >
                    <input
                        type="radio"
                        :name="`${pokemon.speciesId}-transport-resource`"
                        :id="`${tile.x},${tile.y}-${resource}-transport`"
                        :value="resource"
                        @input="game.updateRouteResource(pokemon, resource, tile)"
                        :checked="resource === route?.resource"
                    />
                    {{ resource }}
                </label>
            </div>
        </div>
        <button
            type="button"
            @click="choseDestination"
        >
            Destination
        </button>
    </template>
</template>

<style scoped>
.pokemon__skill {
    display: flex;
    justify-content: space-between;
}
.transport-resources-wrapper {
    position-area: bottom right;
}
.transport-resources {
    display: flex;
    flex-direction: column;
}
</style>
