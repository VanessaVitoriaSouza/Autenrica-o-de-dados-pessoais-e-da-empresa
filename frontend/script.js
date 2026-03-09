const form = document.getElementById("formCadastro");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const dados = {
    email: document.getElementById("email").value,
    nome: document.getElementById("nome").value,
    senha: document.getElementById("senha").value,
    criacao: document.getElementById("criacao").value,
    conclusao: document.getElementById("conclusao").value,
    atividade: document.getElementById("atividade").value,
    envio: document.getElementById("envio").value
  };

  try {
    const resposta = await fetch("http://localhost:3001/usuarios", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(dados)
    });

    const resultado = await resposta.json();
    console.log(resultado);

    alert("Dados enviados com sucesso!");
    form.reset();

  } catch (erro) {
    console.error("Erro:", erro);
    alert("Erro ao enviar dados");
  }
});