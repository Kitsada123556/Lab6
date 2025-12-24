import type { Pokemon } from './pokemon';

// Generic Interface สำหรับ API Response
interface ApiResponse {
    data: T;
    status: number;
    message: string;
    timestamp: Date;
}

// ใช้งานกับ Pokemon
type PokemonResponse = ApiResponse;
type PokemonListResponse = ApiResponse;

// Generic สำหรับ Pagination
interface PaginatedResponse {
    count: number;
    next: string | null;
    previous: string | null;
    results: T[];
}

// Pokemon List จาก API จริง
interface PokemonListItem {
    name: string;
    url: string;
}

type PokemonList = PaginatedResponse;

// ตัวอย่างข้อมูลจริงจาก API
const exampleResponse: PokemonList = {
    count: 1281,
    next: "https://pokeapi.co/api/v2/pokemon?offset=20&limit=20",
    previous: null,
    results: [
        { name: "bulbasaur", url: "https://pokeapi.co/api/v2/pokemon/1/" },
        { name: "ivysaur", url: "https://pokeapi.co/api/v2/pokemon/2/" }
    ]
};

export type { ApiResponse, PaginatedResponse, PokemonList, PokemonListItem };