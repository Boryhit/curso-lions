interface IUser {
    id: number;
    name: string;
    email: string;
    isActive: boolean;
  } 

  const usuario1: IUser = {
    id: 1,
    name: "Alice",
    email: "alice@email.com",
    isActive: true,
  };
  
  const usuario2: IUser = {
    id: 2,
    name: "Bob",
    email: "bob@email.com",
    isActive: false,
  };
  
  // Exemplo de um objeto inválido (terá um erro de compilação)
  //const usuarioInvalido: IUser = {
  //  id: 3,
  //  name: "Charlie",
    // Falta a propriedade 'email' e o tipo de 'isActive' está incorreto
   // isActive: "true",
  //};

  interface IProduct {
    id: number;
    name: string;
    price: number;
    inStock: boolean;
    categories: string[];
  }

  const produto1: IProduct = {
    id: 1,
    name: "Teclado-Fortreck",
    price: 250,
    inStock: true,
    categories: ["Teclado"],
  };
  const produto2: IProduct = {
    id: 2,
    name: "Monitor-Enterprise",
    price: 400,
    inStock: true,
    categories: ["Monitor"],
  }

  interface IUser {
    id: number;
    name: string;
    email: string;
    isActive: boolean;
  } 
  
type UserRole = 'admin' | 'user';

interface IAdminUser extends IUser {
  role: UserRole
}

interface IUsers {
  id: number;
  name: string;
  role: UserRole; // A propriedade 'role' agora usa o nosso novo tipo.
}

const usuarioAdmin: IUsers = {
  id: 1,
  name: "Alice",
  role: 'admin', // Válido
};

const usuarioComum: IUsers = {
  id: 2,
  name: "Bob",
  role: 'user', // Válido
};

// Isso gerará um erro de compilação, pois 'moderator' não é um valor válido para UserRole.
//const usuarioInvalido: IUsers = {
 // id: 3,
//  name: "Charlie",
 // role: 'moderator',
//};

function usuario(usuario: IUsers) {
    console.log ("nome do usuario "+ usuario.name);
    console.log ("id do usuario "+ usuario.id);
    console.log ("permissao do usuario "+ usuario.role);
}
usuario(usuarioComum)

function produto(produto: IProduct) {
  console.log ("id do produto "+ produto.id);
  console.log ("nome do produto "+ produto.name);
  console.log ("possui estoque "+ produto.inStock);
  console.log ("categoria do produto "+ produto.categories);
  console.log ("preco do produto"+ produto.price);
}
produto(produto1)