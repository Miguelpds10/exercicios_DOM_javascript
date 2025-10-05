<html>
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css" rel="stylesheet" integrity="sha384-sRIl4kxILFvY47J16cr9ZwB07vP4J8+LH7qKQnuqkuIAvNWLzeN8tE5YBujZqJLB" crossorigin="anonymous">
  <h1 class="text-center">Exercicios de JavaScript usando o DOM</h1>
  <p>Esse repositório tem a resolução de 5 exercícios de JavaScript usando DOM com o HTML e o CSS</p>
  <h3>Contador Simples</h3>
  <ol>
    <li>Crie um elemento h2 que começa com o texto "0"</li>
    <li>Crie dois botões: um com o texto "Incrementar" e outro com "Resetar".</li>
    <li>Ao clicar em "Incrementar", o número no h2 deve aumentar em 1.</li>
    <li>Ao clicar em "Resetar", o número no h2 deve voltar para 0.</li>
  </ol>
  <h3>Saudacao Interativa</h3>
  <ol>
    <li>Crie um input type="text" para o usuário digitar o nome.</li>
    <li>Crie um button com o texto "Saudar".</li>
    <li>Crie um p vazio para exibir a mensagem.</li>
    <li>Quando o botão for clicado, o parágrafo deve exibir uma mensagem como "Olá, [Nome digitado]! Seja bem-vindo(a)!".</li>
    <li>Use um if/else: Se o campo de texto estiver vazio, a mensagem no parágrafo deve ser "Por favor, digite seu nome.".</li>
  </ol>
  <h3>Galeria de Imagens Simples</h3>
  <ol>
    <li>Crie um elemento img na tela.</li>
    <li>Crie dois botões: "Anterior" e "Próximo".</li>
    <li>No seu JavaScript, crie um array com 3 a 4 links de imagens (pode pegar da internet).</li>
    <li>Ao clicar em "Próximo", a imagem exibida no <img> deve ser a próxima do array.</li>
    <li>Ao clicar em "Anterior", a imagem deve ser a anterior do array.</li>
  </ol>
  <h3>FAQ</h3>
  <ol>
    <li>Crie um h3 para a pergunta (ex: "O que é DOM?").</li>
    <li>Logo abaixo, crie um <div> para a resposta.</li>
    <li>No seu CSS (pode ser na tag <style>), crie uma classe .escondido display: none e aplique-a ao <div> da resposta.</li>
    <li>Usando JavaScript, adicione um evento de clique ao h3 da pergunta.</li>
    <li>Quando a pergunta for clicada, use classList.toggle('escondido') no <div> da resposta para mostrá-la ou escondê-la.</li>
  </ol>
     <h3>Lista de Tarefas</h3>
  <ol>
    <li>Crie um input type="text" onde o usuário pode digitar uma nova tarefa.</li>
    <li>Crie um button "Adicionar Tarefa".</li>
    <li>Crie uma lista não ordenada (<ul>) vazia.</li>
    <li>Quando o botão for clicado: a. Pegue o texto do input. b. Crie um novo elemento <li> usando document.createElement('li'). c. Defina o textContent do novo <li> com o texto da tarefa. d. Adicione o novo <li> à <ul> usando lista.appendChild(novoItem). e. (Opcional) Limpe o campo de input depois de adicionar a tarefa</li>
  </ol>  
</html>
