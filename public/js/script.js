const botaoTema = document.querySelector("#btn-tema");

const temaSalvo = localStorage.getItem("tema");

if (temaSalvo === "escuro") {
  document.documentElement.setAttribute("data-tema", "escuro");

  botaoTema.setAttribute("aria-label", "Ativar tema claro");
  botaoTema.setAttribute("title", "Ativar tema claro");
}

botaoTema.addEventListener("click", function () {
  const temaAtual = document.documentElement.getAttribute("data-tema");

  if (temaAtual === "escuro") {
    document.documentElement.removeAttribute("data-tema");

    botaoTema.setAttribute("aria-label", "Ativar tema escuro");
    botaoTema.setAttribute("title", "Ativar tema escuro");

    localStorage.setItem("tema", "claro");

  } else {
    document.documentElement.setAttribute("data-tema", "escuro");

    botaoTema.setAttribute("aria-label", "Ativar tema claro");
    botaoTema.setAttribute("title", "Ativar tema claro");

    localStorage.setItem("tema", "escuro");
  }
});

const formContato = document.querySelector("#formContato");

formContato.addEventListener("submit", function (event) {
  event.preventDefault();

  const nome = document.querySelector("#nome").value;
  const email = document.querySelector("#email").value;
  const mensagem = document.querySelector("#mensagem").value;

  const mensagemConfirmacao = document.querySelector("#mensagemConfirmacao");

  fetch("/contato", {
    method: "POST",

    headers: {
      "Content-Type": "application/json",
    },

    body: JSON.stringify({
      nome: nome,
      email: email,
      mensagem: mensagem,
    }),
  })
    .then((resposta) => {
      if (!resposta.ok) {
        return resposta.json().then((dados) => {
          throw new Error(dados.mensagem);
        });
      }

      return resposta.json();
    })
    .then((dados) => {
      mensagemConfirmacao.textContent =
        dados.mensagem + " Obrigado pelo contato, " + nome + ".";

      formContato.reset();
    })
    .catch((erro) => {
      console.error("Erro ao enviar mensagem:", erro);

      if (erro instanceof TypeError) {
        mensagemConfirmacao.textContent =
          "Não foi possível enviar sua mensagem. Tente novamente mais tarde.";
        return;
      }

      mensagemConfirmacao.textContent = erro.message;
    });
});
