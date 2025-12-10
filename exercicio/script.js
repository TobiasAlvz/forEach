// Lista de notas (inicialmente todas 0)
let notas = [0, 0, 0, 0, 0];

// Pega todos os botões de adicionar nota
document.querySelectorAll(".btn-nota").forEach((btn) => {
  btn.onclick = () => {
    // Pega o ID do aluno (1,2,3,4,5)
    const id = Number(btn.dataset.id);

    // Pergunta a nota
    const novaNota = Number(prompt("Digite a nota (0 a 10):"));

    // Verifica se a nota é válida
    if (isNaN(novaNota)) {
      alert("Por favor, digite um número válido.");
      return;
    }

    // Verifica se está no intervalo permitido
    if (novaNota < 0 || novaNota > 10) {
      alert("Nota inválida! A nota deve ser entre 0 e 10.");
      return;
    }

    // Atualiza no array
    notas[id - 1] = novaNota;

    // Atualiza no HTML
    document.getElementById(`nota-${id}`).textContent = novaNota;

    // Recalcula a média
    atualizarMedia();
  };
});

// Função que calcula a média
function atualizarMedia() {
  let soma = 0;

  // Soma todas as notas com forEach
  notas.forEach((valor) => {
    soma += valor;
  });

  const media = soma / notas.length;

  document.getElementById("media").textContent = media.toFixed(2);
}
