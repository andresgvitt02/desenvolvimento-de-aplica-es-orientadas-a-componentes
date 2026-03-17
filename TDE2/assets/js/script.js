const botao = document.getElementById("btn");
const texto = document.getElementById("texto");

botao.addEventListener("click", () => {
    texto.textContent = "Você ganhou um vale desconto de R$1,00 no primeiro mês de assinatura!";
});