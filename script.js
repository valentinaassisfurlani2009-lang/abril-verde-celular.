function mostrar(id) {
  document.querySelectorAll('.trecho').forEach(div => div.style.display = "none");
  document.getElementById(id).style.display = "block";
}

function login() {
  window.location.href = "personagens.html";
}

function pagina() {
  window.location.href = "historia.html";
}

function mostrar(id) {
  // esconde todos os trechos
  let trechos = document.querySelectorAll(".trecho");
  trechos.forEach(t => t.style.display = "none");

  // mostra o trecho escolhido
  document.getElementById(id).style.display = "block";
}

// 🔹 Função para voltar ao início da história
function voltarHistoria() {
  let trechos = document.querySelectorAll(".trecho");
  trechos.forEach(t => t.style.display = "none");

  // volta para a introdução
  document.getElementById("intro").style.display = "block";
}
