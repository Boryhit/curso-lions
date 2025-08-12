"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const app = (0, express_1.default)();
const port = 3000;
app.get('/index', (req, res) => {
    res.send('Bem vindo');
});
const users = [
    { id: 1, name: 'Ana Silva', },
    { id: 2, name: 'Bruno Costa', },
    { id: 3, name: 'Carla Oliveira', },
    { id: 4, name: 'Daniel Santos', },
];
//app.get('/users', (req, res) => {
//  res.send(users);
//});
app.use(express_1.default.json());
app.get('/users', (req, res) => {
    res.status(200).json(users);
});
app.get('/users/:id', (req, res) => {
    // 1. Capturar o ID da URL
    // req.params.id retorna o ID como uma string.
    // Usamos parseInt() para convertê-lo em um número.
    const userId = parseInt(req.params.id);
    // 2. Encontrar o usuário no array
    // O método .find() itera sobre o array e retorna o primeiro elemento que
    // satisfaz a condição (user.id === userId).
    const user = users.find(u => u.id === userId);
    if (user) {
        // Se o usuário existir, retorna ele com status 200 (OK)
        res.status(200).json(user);
    }
    else {
        // Se não for encontrado, retorna status 404 (Not Found)
        res.status(404).json({ message: 'Usuário não encontrado.' });
    }
    ;
});
//```typescript
// Rota POST /users
// Adiciona um novo usuário ao array
app.post('/users', (req, res) => {
    const newUser = req.body;
    // 1. Validação simples do corpo da requisição
    // Verifica se as propriedades essenciais existem.
    if (!newUser.name) {
        return res.status(400).json({ message: 'Nome é obrigatório.' });
    }
    // 2. Criação do novo usuário
    // Atribui um novo ID e um valor padrão para 'isActive'.
    const newId = users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1;
    const createdUser = {
        id: newId,
        name: newUser.name,
    };
    // 3. Adicionar o novo usuário ao array
    users.push(createdUser);
    // 4. Retornar o usuário criado com o status 201 (Created)
    res.status(201).json(createdUser);
});
app.post('/users', (req, res) => {
    res.json(users);
});
app.listen(port, () => {
    console.log("Api iniciada na porta: " + port);
});
//# sourceMappingURL=server.js.map