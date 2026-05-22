const API = "http://127.0.0.1:8000/livros";

window.onload = carregarLivros;

// listar todos
function carregarLivros() {
  fetch(API)
    .then(res => res.json())
    .then(data => {
      const lista = document.getElementById("listaLivros");
      lista.innerHTML = "";

      data.forEach(livro => {
        const li = document.createElement("li");

        li.innerHTML = `
          <span>
            <strong>${livro.id} - ${livro.titulo}</strong> 
            (${livro.autor}, ${livro.ano})
          </span>
          <button class="delete" onclick="deletarLivro(${livro.id})">X</button>
        `;

        lista.appendChild(li);
      });
    });
}

// consultar por ID
function consultarLivro() {
  const id = document.getElementById("idLivro").value;
  console.log(id)

  fetch(`${API}/${id}`)
    .then(res => {
      if (!res.ok) throw new Error("Livro não encontrado");
      return res.json();
    })
    .then(livro => {
      const resultado = document.getElementById("resultado");

      resultado.innerHTML = `
        <p><strong>ID:</strong> ${livro.id}</p>
        <p><strong>Título:</strong> ${livro.titulo}</p>
        <p><strong>Autor:</strong> ${livro.autor}</p>
        <p><strong>Gênero:</strong> ${livro.genero}</p>
        <p><strong>Ano:</strong> ${livro.ano}</p>
      `;
    })
    .catch(() => {
      document.getElementById("resultado").innerHTML =
        "<p style='color:red;'>Livro não encontrado</p>";
    });
}

// deletar
function deletarLivro(id) {
  fetch(`${API}/${id}`, {
    method: "DELETE"
  })
    .then(() => carregarLivros());
}