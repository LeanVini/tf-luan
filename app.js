// Array inicial de tarefas
const todos = [
  "Estudar JavaScript",
  "Praticar exercícios",
  "Ler documentação"
];

// Pegando os elementos do DOM
const listWrapper = document.getElementById("list-wrapper");
const input = document.getElementById("todo-input");
const addBtn = document.getElementById("add-btn");

// Criando a UL dentro da section
const ul = document.createElement("ul");
listWrapper.appendChild(ul);

// Função para criar um item da lista (li) com botão deletar
function createTodoItem(text) {
  const li = document.createElement("li");

  // Span para o texto (facilita aplicar estilo de concluído)
  const span = document.createElement("span");
  span.textContent = text;

  // Evento de clique para riscar tarefa
  span.addEventListener("click", () => {
    span.classList.toggle("completed");
  });

  // Botão deletar
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Deletar";

  // Evento de click que remove o <li>
  deleteBtn.addEventListener("click", () => {
    ul.removeChild(li);
  });

  li.appendChild(span);
  li.appendChild(deleteBtn);
  return li;
}

// Renderizar as tarefas iniciais
todos.forEach(todo => {
  const li = createTodoItem(todo);
  ul.appendChild(li);
});

// Evento do botão Adicionar
addBtn.addEventListener("click", () => {
  const value = input.value.trim();
  if (value !== "") {
    const li = createTodoItem(value);
    ul.appendChild(li);
    input.value = ""; // limpa o campo
  }
});
