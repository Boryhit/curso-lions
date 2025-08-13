let nomeDoProduto: string = "Camiseta";

let precoDoProduto: number = 50.00;

let emEstoque: boolean = true;

let nomesDoProduto: string[] = ["Camiseta","Calça","Blusa","Tênis"]

let cordenadas: [number, number] = [25,30];

enum StatusPedido {
    Pendente,
    Processando,
    Entregue,
    Cancelado
}

let statusp: StatusPedido = StatusPedido.Entregue;

interface Produto {
    nome: string;
    preco: number;
    estoque?: boolean;
}
let produtos: Produto [] = [
    {nome: "Teclado-Gamer", preco: 250}
];

// Define a estrutura do produto usando uma interface
interface Produto {
    nome: string;
    preco: number;
  }
  
  function formatarMensagemDoProduto(produto: Produto): string {
    return `O produto "${produto.nome}" custa R$ ${produto.preco.toFixed(2)}.`;
  }
  
  // Exemplo de uso da função com a interface
  const meuProduto: Produto = {
    nome: "Teclado Mecânico",
    preco: 450.75,
  };
  
  const mensagem2 = formatarMensagemDoProduto(meuProduto);
  
  console.log(mensagem2);
  // Saída: O produto "Teclado Mecânico" custa R$ 450.75.