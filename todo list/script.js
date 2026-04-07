const STORAGE_KEY = "daily-focus-todos";

const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const list = document.getElementById("todo-list");
const statusText = document.getElementById("status-text");
const clearCompletedButton = document.getElementById("clear-completed");
const template = document.getElementById("todo-item-template");

let todos = loadTodos();

function loadTodos() {
  try {
    const storedTodos = localStorage.getItem(STORAGE_KEY);
    return storedTodos ? JSON.parse(storedTodos) : [];
  } catch {
    return [];
  }
}

function saveTodos() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

function createTodo(text) {
  return {
    id: crypto.randomUUID(),
    text,
    completed: false,
  };
}

function renderTodos() {
  list.innerHTML = "";

  if (todos.length === 0) {
    const emptyState = document.createElement("li");
    emptyState.className = "empty-state";
    emptyState.textContent = "No tasks yet. Add one to get started.";
    list.appendChild(emptyState);
  } else {
    todos.forEach((todo) => {
      const item = template.content.firstElementChild.cloneNode(true);
      const toggle = item.querySelector(".todo-toggle");
      const text = item.querySelector(".todo-text");
      const deleteButton = item.querySelector(".delete-button");

      item.dataset.id = todo.id;
      item.classList.toggle("completed", todo.completed);
      toggle.checked = todo.completed;
      text.textContent = todo.text;

      toggle.addEventListener("change", () => toggleTodo(todo.id));
      deleteButton.addEventListener("click", () => deleteTodo(todo.id));

      list.appendChild(item);
    });
  }

  const remainingCount = todos.filter((todo) => !todo.completed).length;
  statusText.textContent = `${remainingCount} task${remainingCount === 1 ? "" : "s"} left`;
  clearCompletedButton.disabled = !todos.some((todo) => todo.completed);
  clearCompletedButton.style.opacity = clearCompletedButton.disabled ? "0.5" : "1";
}

function addTodo(text) {
  todos.unshift(createTodo(text));
  saveTodos();
  renderTodos();
}

function toggleTodo(id) {
  todos = todos.map((todo) =>
    todo.id === id ? { ...todo, completed: !todo.completed } : todo
  );
  saveTodos();
  renderTodos();
}

function deleteTodo(id) {
  todos = todos.filter((todo) => todo.id !== id);
  saveTodos();
  renderTodos();
}

function clearCompleted() {
  todos = todos.filter((todo) => !todo.completed);
  saveTodos();
  renderTodos();
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const text = input.value.trim();
  if (!text) {
    input.focus();
    return;
  }

  addTodo(text);
  form.reset();
  input.focus();
});

clearCompletedButton.addEventListener("click", clearCompleted);

renderTodos();
