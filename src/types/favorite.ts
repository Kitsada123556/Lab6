// Interface สำหรับ Favorite Pokemon (จะใช้ใน Part 5)
interface FavoritePokemon {
    readonly id: number;        // ห้ามแก้ไข ID
    readonly pokemonId: number; // Pokemon ตัวไหน
    name: string;
    notes?: string;             // Optional - ไม่ใส่ก็ได้
    rating?: 1 | 2 | 3 | 4 | 5; // Rating 1-5 ดาว
    addedAt: Date;
}

// ใช้งาน
const myFavorite: FavoritePokemon = {
    id: 1,
    pokemonId: 25,
    name: "Pikachu",
    notes: "My first Pokemon!",  // Optional แต่ใส่ก็ได้
    addedAt: new Date()
    // rating ไม่ใส่ก็ OK
};

// myFavorite.id = 2;  // ❌ Error! readonly

export type { FavoritePokemon };