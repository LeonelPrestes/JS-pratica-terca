import axios from "axios";

const botao = document.querySelector("#carregar");
const busca = document.querySelector("#busca");
const status = document.querySelector("#status");
const lista = document.querySelector("#lista");

const dadosLocais = localStorage.getItem("usuarios");
let usuarios = dadosLocais ? JSON.parse(dadosLocais) : [];

function salvarUsuarios() {
  localStorage.setItem("usuarios", JSON.stringify(usuarios));
}

function renderizar() {
  const termo = busca.value.trim().toLowerCase();

  const filtrados = usuarios.filter((usuario) =>
    usuario.name.toLowerCase().includes(termo)
  );

  lista.replaceChildren();

  filtrados.forEach((usuario) => {
    const item = document.createElement("li");
    item.textContent = usuario.name + " — " + usuario.email;
    lista.append(item);
  });

  status.textContent = filtrados.length + " usuário(s) encontrado(s).";
}

async function carregarUsuarios() {
  botao.disabled = true;
  status.textContent = "Carregando...";

  try {
    const resposta = await axios.get(
      "https://jsonplaceholder.typicode.com/users"
    );

    const dados = resposta.data;

    if (!Array.isArray(dados)) {
      throw new Error("Resposta inesperada.");
    }

    usuarios = dados;
    salvarUsuarios();
    renderizar();
  } catch (erro) {
    status.textContent = "Não foi possível carregar os usuários.";
    console.error(erro);
  } finally {
    botao.disabled = false;
  }
}

botao.addEventListener("click", carregarUsuarios);
busca.addEventListener("input", renderizar);

const formulario = document.querySelector("#formulario");
const statusPost = document.querySelector("#status-post");
const resultado = document.querySelector("#resultado");
const enviar = formulario.querySelector("button");

async function criarUsuario(evento) {
  evento.preventDefault();
  enviar.disabled = true;
  statusPost.textContent = "Enviando...";
  resultado.textContent = "";

  try {
    const resposta = await axios.post(
      "https://jsonplaceholder.typicode.com/users",
      {
        name: document.querySelector("#nome").value.trim(),
        email: document.querySelector("#email").value.trim()
      }
    );

    const usuario = resposta.data;
    usuarios.push(usuario);
    salvarUsuarios();
    renderizar();
    resultado.textContent = usuario.name + " — " + usuario.email + " (ID: " + usuario.id + ")";
    statusPost.textContent = "Usuário enviado com sucesso (simulação).";
    formulario.reset();
  } catch (erro) {
    statusPost.textContent = "Não foi possível enviar o usuário.";
    console.error(erro);
  } finally {
    enviar.disabled = false;
  }
}

formulario.addEventListener("submit", criarUsuario);

const limpar = document.querySelector("#limpar");

limpar.addEventListener("click", () => {
  usuarios = [];
  localStorage.removeItem("usuarios");
  busca.value = "";
  resultado.textContent = "";
  statusPost.textContent = "";
  renderizar();
});

renderizar();