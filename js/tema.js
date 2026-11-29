// ==========================================
// Elos - Modo claro / modo escuro
// Usa o atributo data-bs-theme do Bootstrap 5.3
// ==========================================

// Aplica o tema salvo assim que a página começa a carregar
let temaSalvo = localStorage.getItem("tema");
if (temaSalvo == "escuro") {
  document.documentElement.setAttribute("data-bs-theme", "dark");
}

// Troca o ícone do botão (lua no modo claro, sol no modo escuro)
function atualizarBotaoTema() {
  let botao = document.getElementById("botao-tema");
  if (botao == null) return;

  let escuro = document.documentElement.getAttribute("data-bs-theme") == "dark";
  if (escuro) {
    botao.innerHTML = '<i class="bi bi-sun"></i>';
    botao.title = "Mudar para o modo claro";
  } else {
    botao.innerHTML = '<i class="bi bi-moon-stars"></i>';
    botao.title = "Mudar para o modo escuro";
  }
}

// Espera a página carregar para achar o botão
document.addEventListener("DOMContentLoaded", function () {
  atualizarBotaoTema();

  document.getElementById("botao-tema").addEventListener("click", function () {
    let escuro = document.documentElement.getAttribute("data-bs-theme") == "dark";
    if (escuro) {
      document.documentElement.removeAttribute("data-bs-theme");
      localStorage.setItem("tema", "claro");
    } else {
      document.documentElement.setAttribute("data-bs-theme", "dark");
      localStorage.setItem("tema", "escuro");
    }
    atualizarBotaoTema();
  });
});
