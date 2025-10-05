const input = document.querySelector("input");
const button = document.querySelector("button");
const lista = document.querySelector("ul");

button.addEventListener("click", function(){
    const tarefa = input.value.trim();

    if(tarefa!== ""){
        const novoItem = document.createElement("li");
        novoItem.textContent = tarefa;
        
        lista.appendChild(novoItem);
        input.value="";
        input.focus();
    }
    else{
        alert("Digite uma tarefa antes de adicionar!");
    }
})