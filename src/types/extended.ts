// Base interface
interface BaseEntity {
    id: number;
    createdAt: Date;
    updatedAt: Date;
}

// Extend เพื่อเพิ่ม properties
interface Pokemon extends BaseEntity {
    name: string;
    types: string[];
    // id, createdAt, updatedAt มาจาก BaseEntity
}

interface Trainer extends BaseEntity {
    name: string;
    badges: number;
    pokemon: Pokemon[];
}

// Multiple inheritance
interface Timestamped {
    createdAt: Date;
    updatedAt: Date;
}

interface Identifiable {
    id: number;
}

interface Item extends Timestamped, Identifiable {
    name: string;
    effect: string;
}

// ใช้งาน
const pokeball: Item = {
    id: 1,
    name: "Poke Ball",
    effect: "Catches Pokemon",
    createdAt: new Date(),
    updatedAt: new Date()
};