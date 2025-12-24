import type { Pokemon, PokemonStat } from '../types/pokemon';

// Function พื้นฐาน
function getPokemonName(pokemon: Pokemon): string {
    return pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1);
}

// Arrow Function
const formatWeight = (weight: number): string => {
    return `${weight / 10} kg`;
};

const formatHeight = (height: number): string => {
    return `${height / 10} m`;
};

// Optional Parameters
function greetPokemon(name: string, trainer?: string): string {
    if (trainer) {
        return `${trainer}'s ${name} says hello!`;
    }
    return `Wild ${name} appeared!`;
}

// Default Parameters
function getPokemonById(id: number = 1): string {
    return `Fetching Pokemon #${id}`;
}

// Rest Parameters
function sumStats(...stats: number[]): number {
    return stats.reduce((total, stat) => total + stat, 0);
}

// การใช้งาน
console.log(greetPokemon("Pikachu"));              // "Wild Pikachu appeared!"
console.log(greetPokemon("Pikachu", "Ash"));       // "Ash's Pikachu says hello!"
console.log(getPokemonById());                     // "Fetching Pokemon #1"
console.log(sumStats(35, 55, 40, 50, 50, 90));    // 320

export { getPokemonName, formatWeight, formatHeight, greetPokemon };