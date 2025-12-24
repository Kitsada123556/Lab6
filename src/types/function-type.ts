import type { Pokemon } from './pokemon';

// กำหนด Type ของ Function
type PokemonFormatter = (pokemon: Pokemon) => string;
type StatCalculator = (stats: number[]) => number;
type EventHandler = (event: React.MouseEvent) => void;

// ใช้ Type กับ Variable
const formatPokemon: PokemonFormatter = (pokemon) => {
    return `#${pokemon.id} ${pokemon.name}`;
};

// Callback function type
type FetchCallback = (
    error: Error | null,
    data: Pokemon | null
) => void;

function fetchPokemon(id: number, callback: FetchCallback): void {
    // Simulated fetch
    setTimeout(() => {
        callback(null, { id, name: "pikachu" } as Pokemon);
    }, 1000);
}

// Async function
async function getPokemon(id: number): Promise {
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
    const data: Pokemon = await response.json();
    return data;
}

export type { PokemonFormatter, StatCalculator, EventHandler };