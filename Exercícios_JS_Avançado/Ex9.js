const input = document.getElementById('ipt');
const mensagem = document.getElementById('mensagem');

const nomesExistentes = ["miller", "adm", "adm2.0", "teste"];

let timeoutId = null;


input.addEventListener('input', () => {
  clearTimeout(timeoutId);
  mensagem.textContent = "Verificando...";
  mensagem.className = "mensagem carregando";

  timeoutId = setTimeout(() => {
    validarUsername(input.value);
  }, 2000); 
});

function validarUsername(nome) {
  if (!nome.trim()) { //É para para caso o sacan* apague
    mensagem.textContent = "Digite um nome.";
    mensagem.className = "mensagem erro";
    return;
  }

  setTimeout(() => {
    if (nomesExistentes.includes(nome.toLowerCase())) {
      mensagem.textContent = "Nome já em uso.";
      mensagem.className = "mensagem erro";
    } else {
      mensagem.textContent = "Nome disponível!";
      mensagem.className = "mensagem sucesso";
    }
  }, 500);
}