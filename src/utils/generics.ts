// Generic Function พื้นฐาน
function identity(value: T): T {
    return value;
}

// T จะถูกกำหนดตอนเรียกใช้
const num = identity(42);       // T = number
const str = identity("hello");  // T = string
const pokemon = identity({ name: "Pikachu", id: 25 }); // T = { name: string, id: number }

// Generic Array Function
function getFirst(items: T[]): T | undefined {
    return items[0];
}

const firstNumber = getFirst([1, 2, 3]);         // number | undefined
const firstName = getFirst(["a", "b", "c"]);     // string | undefined

// Multiple Type Parameters
function pair(key: K, value: V): [K, V] {
    return [key, value];
}

const pokePair = pair(25, "Pikachu");  // [number, string]