// Objeto que funciona como uma "tabela" de produtos.
// Cada chave (1, 2, 3) é o ID do produto.
// Cada produto tem nome e preço.
const produtos = {
  1: { nome: "Hambúrguer", preco: 25.9 },
  2: { nome: "Batata Frita", preco: 15.0 },
  3: { nome: "Refrigerante", preco: 8.5 },
};

// Variável que guarda a quantidade de itens no carrinho.
// Começa em zero (ninguém adicionou nada ainda).
let qtd = 0;

// Variável que guarda o valor total do carrinho, começando em zero.
let total = 0;

// Seleciona TODOS os botões que têm a classe .btn-add.
// O querySelectorAll retorna uma lista de elementos.
// O forEach percorre cada botão da lista.
document.querySelectorAll(".btn-add").forEach((btn) => {
  // Para cada botão encontrado, adicionamos um evento de clique.
  btn.onclick = () => {
    // Pegamos o data-id do botão clicado.
    // O dataset sempre retorna strings, então usamos Number() para converter para número.
    const id = Number(btn.dataset.id);

    // Chamamos a função que adiciona o produto no carrinho,
    // passando o id do produto (1, 2 ou 3).
    adicionarCarrinho(id);
  };
});

// Função responsável por atualizar o carrinho na tela.
function adicionarCarrinho(id) {
  // Aumenta a quantidade de itens em 1.
  qtd++;

  // Soma ao total o preço do produto com o ID correspondente.
  // produtos[id] acessa o produto certo.
  // produtos[id].preco pega o preço dele.
  total += produtos[id].preco;

  // Atualiza o número de itens na tela.
  document.getElementById("qtd").textContent = qtd;

  // Atualiza o total na tela com duas casas decimais.
  document.getElementById("total").textContent = total.toFixed(2);
}
