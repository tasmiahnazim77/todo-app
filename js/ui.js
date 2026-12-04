// ui.js: builds and updates the HTML only
const list = document.querySelector("#task-list");
const statusText = document.querySelector("#status");
const countText = document.querySelector("#count");
const formMessage = document.querySelector("#form-message");
const form = document.querySelector("#task-form");
const input = document.querySelector("#task-input");

export function showLoading() {
  statusText.className = "";
  statusText.textContent = "Loading tasks...";
}

export function showError(message) {
  statusText.className = "error";
  statusText.textContent = message;
}

export function showFormMessage(message) {
  formMessage.textContent = message;
}

export function clearInput() {
  input.value = "";
}

function createTaskItem(task) {
  const item = document.createElement("li");
  item.dataset.id = task.id;
  if (task.completed) {
    item.classList.add("completed");
  }

  const title = document.createElement("span");
  title.textContent = task.title;

  const toggleButton = document.createElement("button");
  toggleButton.type = "button";
  toggleButton.className = "toggle-btn";
  toggleButton.textContent = task.completed ? "Undo" : "Complete";

  const deleteButton = document.createElement("button");
  deleteButton.type = "button";
  deleteButton.className = "delete-btn";
  deleteButton.textContent = "Delete";

  item.append(title, toggleButton, deleteButton);
  return item;
}

export function renderTasks(tasks) {
  list.innerHTML = "";
  statusText.className = "";
  statusText.textContent = tasks.length === 0 ? "No tasks yet. Add one above." : "";

  tasks.forEach((task) => list.append(createTaskItem(task)));

  const done = tasks.filter((task) => task.completed).length;
  countText.textContent = `${done} of ${tasks.length} completed`;
}

export function onAddTask(handler) {
  form.addEventListener("submit", (event) => {
    event.preventDefault(); // stop the page from reloading
    handler(input.value.trim());
  });
}

export function onToggleTask(handler) {
  list.addEventListener("click", (event) => {
    if (event.target.classList.contains("toggle-btn")) {
      handler(Number(event.target.closest("li").dataset.id));
    }
  });
}

export function onDeleteTask(handler) {
  list.addEventListener("click", (event) => {
    if (event.target.classList.contains("delete-btn")) {
      handler(Number(event.target.closest("li").dataset.id));
    }
  });
}