"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let nomeDoProduto = "Camiseta";
let precoDoProduto = 50.00;
let emEstoque = true;
let nomesDoProduto = ["Camiseta", "Calça", "Blusa", "Tênis"];
let cordenadas = [25, 30];
var StatusPedido;
(function (StatusPedido) {
    StatusPedido[StatusPedido["Pendente"] = 0] = "Pendente";
    StatusPedido[StatusPedido["Processando"] = 1] = "Processando";
    StatusPedido[StatusPedido["Entregue"] = 2] = "Entregue";
    StatusPedido[StatusPedido["Cancelado"] = 3] = "Cancelado";
})(StatusPedido || (StatusPedido = {}));
let statusp = StatusPedido.Entregue;
let produtos = [
    { nome: "Teclado-Gamer", preco: 250 }
];
function formatarMensagemDoProduto(produto) {
    return `O produto "${produto.nome}" custa R$ ${produto.preco.toFixed(2)}.`;
}
// Exemplo de uso da função com a interface
const meuProduto = {
    nome: "Teclado Mecânico",
    preco: 450.75,
};
const mensagem2 = formatarMensagemDoProduto(meuProduto);
console.log(mensagem2);
// Saída: O produto "Teclado Mecânico" custa R$ 450.75.
//# sourceMappingURL=data.js.map