"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const usuario1 = {
    id: 1,
    name: "Alice",
    email: "alice@email.com",
    isActive: true,
};
const usuario2 = {
    id: 2,
    name: "Bob",
    email: "bob@email.com",
    isActive: false,
};
const produto1 = {
    id: 1,
    name: "Teclado-Fortreck",
    price: 250,
    inStock: true,
    categories: ["Teclado"],
};
const produto2 = {
    id: 2,
    name: "Monitor-Enterprise",
    price: 400,
    inStock: true,
    categories: ["Monitor"],
};
const usuarioAdmin = {
    id: 1,
    name: "Alice",
    role: 'admin', // Válido
};
const usuarioComum = {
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
function usuario(usuario) {
    console.log("nome do usuario " + usuario.name);
    console.log("id do usuario " + usuario.id);
    console.log("permissao do usuario " + usuario.role);
}
usuario(usuarioComum);
function produto(produto) {
    console.log("id do produto " + produto.id);
    console.log("nome do produto " + produto.name);
    console.log("possui estoque " + produto.inStock);
    console.log("categoria do produto " + produto.categories);
    console.log("preco do produto" + produto.price);
}
produto(produto1);
//# sourceMappingURL=icomerce.js.map