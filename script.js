const botao = document.querySelector("#jogar");
const resultado = document.querySelector("#resultado");

botao.addEventListener("click", jogar);

function jogar() {
  const secreto = Math.floor(Math.random() * 10) + 1;
  let palpite;
  let tentativas = 0;
  let mensagem = "Qual é o número secreto? (1 a 10)";

  // A primeira pergunta é feita antes de testar a condição.
  do {
    const resposta = prompt(mensagem);

    if (resposta === null) {
      resultado.textContent = "Jogo cancelado. Podes voltar a jogar.";
      return;
    }

    palpite = Number(resposta);

    if (!Number.isInteger(palpite) || palpite < 1 || palpite > 10) {
      mensagem = "Escreve um número inteiro de 1 a 10.";
      continue;
    }

    tentativas++;

    if (palpite < secreto) {
      mensagem = "O número secreto é maior. Tenta outra vez.";
    } else if (palpite > secreto) {
      mensagem = "O número secreto é menor. Tenta outra vez.";
    }
  } while (palpite !== secreto);

  const palavra = tentativas === 1 ? "tentativa" : "tentativas";
  resultado.textContent = `Acertaste em ${tentativas} ${palavra}!`;
}
