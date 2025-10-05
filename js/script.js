document.addEventListener("DOMContentLoaded", function(){

    const botaoIncrementar = document.getElementById("incrementar");
    const botaoResetar = document.getElementById("resetar");
    const contador = document.querySelector("h2");
    let valor = 0;

    botaoIncrementar.addEventListener("click", function(){
    valor++;
    contador.textContent = valor;
    });

    botaoResetar.addEventListener("click", function(){
    valor = 0;
    contador.textContent = valor;
    });
});
