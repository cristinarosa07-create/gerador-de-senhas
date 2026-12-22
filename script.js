const senhaSaida = document.getElementById("senha-saida");
const tamanhoInput = document.getElementById("tamanho");
const tamanhoValor = document.getElementById("tamanho-valor");
const btnGerar = document.getElementById("btn-gerar");
const btnCopiar = document.getElementById("btn-copiar");
const feedbackCopia = document.getElementById("feedback-copia");

const conjuntos = {
  maiusculas: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  minusculas: "abcdefghijklmnopqrstuvwxyz",
  numeros: "0123456789",
  simbolos: "!@#$%&*()-_=+"
};

// Desafio 1: atualizar o valor do slider e ligar o botão Gerar
tamanhoInput.addEventListener("input", () => {
  tamanhoValor.textContent = tamanhoInput.value;
});

function gerarSenha() {
  const tamanho = Number(tamanhoInput.value);
  const ativos = [];

  if (document.getElementById("maiusculas").checked) ativos.push(conjuntos.maiusculas);
  if (document.getElementById("minusculas").checked) ativos.push(conjuntos.minusculas);
  if (document.getElementById("numeros").checked) ativos.push(conjuntos.numeros);
  if (document.getElementById("simbolos").checked) ativos.push(conjuntos.simbolos);

  // Desafio 2: impedir senha vazia se nenhuma caixa estiver marcada
  if (ativos.length === 0) {
    senhaSaida.value = "";
    feedbackCopia.textContent = "Marque pelo menos uma opção.";
    return;
  }

  const todosCaracteres = ativos.join("");
  const caracteresSenha = [];

  // Desafio 3: garantir ao menos 1 caractere de cada grupo marcado
  ativos.forEach((grupo) => {
    const indice = Math.floor(Math.random() * grupo.length);
    caracteresSenha.push(grupo[indice]);
  });

  while (caracteresSenha.length < tamanho) {
    const indice = Math.floor(Math.random() * todosCaracteres.length);
    caracteresSenha.push(todosCaracteres[indice]);
  }

  // Embaralhar para não ficar previsível
  for (let i = caracteresSenha.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [caracteresSenha[i], caracteresSenha[j]] = [caracteresSenha[j], caracteresSenha[i]];
  }

  senhaSaida.value = caracteresSenha.join("");
  feedbackCopia.textContent = "";
}

// Desafio 4: copiar com Clipboard API e fallback
btnCopiar.addEventListener("click", async () => {
  if (!senhaSaida.value) return;

  try {
    await navigator.clipboard.writeText(senhaSaida.value);
    feedbackCopia.textContent = "Senha copiada!";
  } catch {
    senhaSaida.select();
    document.execCommand("copy");
    feedbackCopia.textContent = "Senha copiada!";
  }
});

btnGerar.addEventListener("click", gerarSenha);

// Gerar uma senha inicial ao abrir a página
gerarSenha();