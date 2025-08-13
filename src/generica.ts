interface IUser {
    id: number;
    name: string;
}

interface IProduct {
    id: number;
    name: string;
    price: number;
  }

function getData<T>(items: T[]): T[] {
    return items;
}

// --- Demonstração de uso ---

// 1. Array de strings
const stringArray: string[] = ['Olá', 'Mundo'];
const resultString = getData<string>(stringArray);
console.log('Array de strings:', resultString); // Saída: Array de strings: [ 'Olá', 'Mundo' ]

// 2. Array de numbers
const numberArray: number[] = [1, 2, 3, 4, 5];
const resultNumber = getData<number>(numberArray);
console.log('Array de numbers:', resultNumber); // Saída: Array de numbers: [ 1, 2, 3, 4, 5 ]

// 3. Array de objetos IUser
const users: IUser[] = [
  { id: 1, name: 'Alice' },
  { id: 2, name: 'Bob' },
  { id: 3, name: 'Charlie' }
];

const resultUser = getData<IUser>(users);
console.log('Array de objetos IUser:', resultUser); 
/* Saída: 
Array de objetos IUser: [ 
  { id: 1, name: 'Alice' }, 
  { id: 2, name: 'Bob' }, 
  { id: 3, name: 'Charlie' } 
]
*/

function getById<T extends {id: number }>(items: T[], id: number): T | undefined {
    return items.find(item => item.id === id);
} 

const userFound = getById(users, 2);
const userNotFound = getById(users, 99);

console.log('Usuário encontrado:', userFound); // Saída: Usuário encontrado: { id: 2, name: 'Bob' }
console.log('Usuário não encontrado:', userNotFound); // Saída: Usuário não encontrado: undefined

console.log('---');

// 2. Array de produtos (IProduct)
const products: IProduct[] = [
  { id: 101, name: 'Laptop', price: 1500 },
  { id: 102, name: 'Mouse', price: 25 },
  { id: 103, name: 'Teclado', price: 75 }
];

const productFound = getById(products, 103);
const productNotFound = getById(products, 200
    
);

if(productFound)[
    console.log("Produto encontrado: ")
]
else[
    console.log("Produto não encontrado: ")
]
console.log('Produto encontrado:', productFound); // Saída: Produto encontrado: { id: 103, name: 'Teclado', price: 75 }
console.log('Produto não encontrado:', productNotFound); // Saída: Produto não encontrado: undefined
