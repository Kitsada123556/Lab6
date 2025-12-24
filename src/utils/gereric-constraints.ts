// Constraint: T ต้องมี property 'id'
interface HasId {
    id: number;
}

function findById(items: T[], id: number): T | undefined {
    return items.find(item => item.id === id);
}

// ใช้งาน
const pokemons = [
    { id: 1, name: "Bulbasaur" },
    { id: 4, name: "Charmander" },
    { id: 7, name: "Squirtle" }
];

const found = findById(pokemons, 4);  // { id: 4, name: "Charmander" }

// Constraint: T ต้องมี property 'name'
interface HasName {
    name: string;
}

function sortByName(items: T[]): T[] {
    return [...items].sort((a, b) => a.name.localeCompare(b.name));
}

const sorted = sortByName(pokemons);
// [{ id: 1, name: "Bulbasaur" }, { id: 4, name: "Charmander" }, { id: 7, name: "Squirtle" }]

// keyof constraint
function getProperty(obj: T, key: K): T[K] {
    return obj[key];
}

const pokemon = { id: 25, name: "Pikachu", type: "electric" };
const name = getProperty(pokemon, "name");  // string
const id = getProperty(pokemon, "id");      // number
// getProperty(pokemon, "invalid");  // ❌ Error!