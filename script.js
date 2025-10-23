const botoes = document.querySelectorAll(".btn-proximo");
const passos = document.querySelectorAll(".passo");

botoes.forEach(botao => {
  botao.addEventListener("click", () => {
    const proximo = botao.getAttribute("data-proximo");
    const resultado = botao.getAttribute("data-resultado");

    // Oculta o passo atual
    const passoAtivo = document.querySelector(".passo.ativo");
    if (passoAtivo) passoAtivo.classList.remove("ativo");

    // Mostra o próximo
    document.getElementById(`passo-${proximo}`).classList.add("ativo");

    // Mensagem de acerto ou erro
    if (resultado === "certo") {
      alert("✅ Acertou! Continue sua aventura!");
    } else if (resultado === "errado") {
      alert("❌ Errou! Mas não desanime, Luna continua sua busca!");
    }
  });
});