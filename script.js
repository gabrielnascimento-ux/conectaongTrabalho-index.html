// SIMULAÇÃO DE BANCO DE DADOS LOCAL (JSON)
let projetos = [
  {
    nome: "Campanha do Agasalho",
    descricao: "Arrecadação de roupas e cobertores para famílias carentes."
  },
  {
    nome: "Educação para Todos",
    descricao: "Reforço escolar para crianças em situação de vulnerabilidade."
  },
  {
    nome: "Cuidando dos Animais",
    descricao: "Apoio a abrigos e resgate de animais de rua."
  }
];

let voluntarios = JSON.parse(localStorage.getItem("voluntarios")) || [];

// EXIBE OS PROJETOS NA TELA
function carregarProjetos() {
  const lista = document.getElementById("listaProjetos");
  lista.innerHTML = "";
  
  projetos.forEach(proj => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.innerHTML = `
      <h3>${proj.nome}</h3>
      <p>${proj.descricao}</p>
      <button onclick="participarProjeto('${proj.nome}')">Quero Ajudar</button>
    `;
    lista.appendChild(card);
  });
}

// CADASTRA VOLUNTÁRIO
document.getElementById("formVoluntario").addEventListener("submit", function(event) {
  event.preventDefault();
  const nome = document.getElementById("nome").value;
  const email = document.getElementById("email").value;
  const interesse = document.getElementById("interesse").value;

  const novoVoluntario = { nome, email, interesse };
  voluntarios.push(novoVoluntario);

  // SALVA LOCALMENTE (simulando banco)
  localStorage.setItem("voluntarios", JSON.stringify(voluntarios));

  alert(`Obrigado por se cadastrar, ${nome}!`);
  this.reset();
  mostrarVoluntarios();
});

// MOSTRA VOLUNTÁRIOS NA TELA
function mostrarVoluntarios() {
  const lista = document.getElementById("listaVoluntarios");
  lista.innerHTML = "";
  voluntarios.forEach(v => {
    const item = document.createElement("li");
    item.textContent = `${v.nome} - ${v.interesse}`;
    lista.appendChild(item);
  });
}

// INTERAÇÃO COM PROJETOS
function participarProjeto(nomeProjeto) {
  alert(`Você se interessou pelo projeto "${nomeProjeto}". Obrigado pela ajuda!`);
}

// INICIALIZA O SISTEMA
carregarProjetos();
mostrarVoluntarios();
