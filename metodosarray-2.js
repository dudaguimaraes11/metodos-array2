// Exercício 1: Renderização de Lista Simples (Simulando JSX)

const categorias = ["Eletrônicos", "Roupas", "Livros"];

const categoriasJSX = categorias.map(cat => `<li>${cat}</li>`); 

console.log(categoriasJSX);

// Exercício 2: Renderização de Componentes com Propriedades (Props e Keys)

const usuarios = [
  { id: 101, nome: "Aline" },
  { id: 102, nome: "Bruno" }
];

const componentesUsuarios = usuarios.map(user => `<UserCard key="${user.id}" nome="${user.nome}" />`); 

console.log(componentesUsuarios);

// Exercício 3: Atualização de Estado - Exclusão de Item

const comentarios = [
  { id: 1, texto: "Ótimo post!" },
  { id: 2, texto: "Não gostei." },
  { id: 3, texto: "Me ajudou muito, valeu!" }
];
const idExcluido = 2;

const novoEstadoComentarios = comentarios.filter(comentario => comentario.id !== idExcluido); 

console.log(novoEstadoComentarios); 

// Exercício 4: Atualização de Estado - Alternando um Valor (Toggle)

const notificacoes = [
  { id: 1, mensagem: "Bem-vindo!", lida: false },
  { id: 2, mensagem: "Você tem 1 nova mensagem", lida: false },
  { id: 3, mensagem: "Atualização de sistema", lida: true }
];
const idLida = 2;

const novoEstadoNotificacoes = notificacoes.map(notificacao => {
  if (notificacao.id === idLida) {
    return { ...notificacao, lida: !notificacao.lida}; 
  } else {
    return notificacao; 
  }
});

console.log(novoEstadoComentarios); 

//Exercício 5: Estado Derivado (Derived State)

const estadoCarrinho = [
  { id: "p1", nome: "Cadeira Gamer", quantidade: 1 },
  { id: "p2", nome: "Monitor", quantidade: 2 },
  { id: "p3", nome: "Cabo HDMI", quantidade: 3 }
];

const totalDeItensNoCarrinho = estadoCarrinho.reduce((total, item) => total + item.quantidade, 0);

console.log(totalDeItensNoCarrinho);


