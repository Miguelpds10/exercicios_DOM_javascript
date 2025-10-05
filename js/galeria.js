const imagens = [
      "https://picsum.photos/id/1015/600/400",
      "https://picsum.photos/id/1025/600/400",
      "https://picsum.photos/id/1035/600/400",
      "https://picsum.photos/id/1045/600/400"
    ];

    let indiceAtual = 0;

    const galeria = document.getElementById("galeria");

    
    function atualizarImagem() {
      galeria.src = imagens[indiceAtual];
    }

    
    function proximo() {
      indiceAtual++;
      if (indiceAtual >= imagens.length) {
        indiceAtual = 0;
      }
      atualizarImagem();
    }

    
    function anterior() {
      indiceAtual--;
      if (indiceAtual < 0) {
        indiceAtual = imagens.length - 1; // vai para a última
      }
      atualizarImagem();
    }

   
    atualizarImagem();