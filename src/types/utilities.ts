interface Pokemon {
    id: number;
    name: string;
    types: string[];
    stats: number[];
}

// Partial - ทุก property เป็น optional
type PartialPokemon = Partial;
// { id?: number; name?: string; types?: string[]; stats?: number[] }

// Required - ทุก property เป็น required
type RequiredPokemon = Required;
// { id: number; name: string; types: string[]; stats: number[] }

// Readonly - ทุก property เป็น readonly
type ReadonlyPokemon = Readonly;
// { readonly id: number; readonly name: string; ... }

// Pick - เลือกบาง properties
type PokemonPreview = Pick;
// { id: number; name: string }

// Omit - เอาออกบาง properties
type PokemonWithoutStats = Omit;
// { id: number; name: string; types: string[] }

// Record - สร้าง object type
type PokemonById = Record;
// { [key: number]: Pokemon }

// Exclude และ Extract สำหรับ Union types
type AllTypes = "fire" | "water" | "grass" | "electric";
type WaterTypes = Extract;  // "water"
type NotWater = Exclude;  // "fire" | "grass" | "electric"

export type {
    PartialPokemon,
    PokemonPreview,
    PokemonWithoutStats
};