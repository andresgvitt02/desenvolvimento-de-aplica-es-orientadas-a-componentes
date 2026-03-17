// Array de objetos pessoas
const data = [
  { nome: "Daniel", idade: 25 },
  { nome: "Maria", idade: 30 },
  { nome: "João", idade: 22 },
  { nome: "Ana", idade: 28 }
]

// Função que retorna os itens da lista
function gerarLista(pessoas) {
  return pessoas.map(item => {
    return `<li>${item.nome} - ${item.idade}</li>`
  }).join("")
}

// Recuperando o id pelo DOM
const ul = document.getElementById("idDesejado")

// Chamando a função e inserindo no innerHTML
ul.innerHTML = gerarLista(data)