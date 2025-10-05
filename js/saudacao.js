function saudar(){
    let nome = document.getElementById("nome").value;
    let mensagem = document.getElementById("mensagem");
    if(nome.trim()=== ""){
        mensagem.textContent = "Por favor, digite seu nome !";
    }
    else{
        mensagem.textContent = "Olá, " + nome + "! Seja bem-vindo(a)!";
    }
}
