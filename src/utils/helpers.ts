import type { Pokemon, PokemonStat } from '../types/pokemon';

// หา Total Stats
function calculateTotalStats(pokemon: Pokemon): number {
    return pokemon.stats.reduce((total, stat) => total + stat.base_stat, 0);
}

// หา Stat ที่สูงสุด
function getHighestStat(pokemon: Pokemon): PokemonStat | undefined {
    return pokemon.stats.reduce((highest, current) =>
            current.base_stat > (highest?.base_stat ?? 0) ? current : highest
        , pokemon.stats[0]);
}

// ดึง Type names
function getTypeNames(pokemon: Pokemon): string[] {
    return pokemon.types.map(t => t.type.name);
}

// Check ว่าเป็น Type ที่ต้องการไหม
function hasType(pokemon: Pokemon, typeName: string): boolean {
    return pokemon.types.some(t => t.type.name === typeName);
}

// สร้าง Pokemon Card Display
interface PokemonDisplay {
    title: string;
    subtitle: string;
    imageUrl: string;
    stats: { name: string; value: number }[];
}

function createPokemonDisplay(pokemon: Pokemon): PokemonDisplay {
    return {
        title: pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1),
        subtitle: getTypeNames(pokemon).join(" / "),
        imageUrl: pokemon.sprites.front_default,
        stats: pokemon.stats.map(s => ({
            name: s.stat.name,
            value: s.base_stat
        }))
    };
}

export {
    calculateTotalStats,
    getHighestStat,
    getTypeNames,
    hasType,
    createPokemonDisplay
};
export type { PokemonDisplay };