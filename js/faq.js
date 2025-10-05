const pergunta = document.getElementById("pergunta");
const resposta = document.getElementById("resposta");

    pergunta.addEventListener("click", () => {
      resposta.classList.toggle("escondido");
    });