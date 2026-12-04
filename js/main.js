// main.js: connects api.js and ui.js
import { fetchTasks } from "./api.js";
import {
  showLoading, showError, showFormMessage, clearInput,
  renderTasks, onAddTask, onToggleTask, onDeleteTask
} from "./ui.js";

let tasks = [];      // all tasks, kept in memory only
let nextId = 1000;   // ids for new tasks, so they do not clash with API ids
let isLoaded = false;

function addTask(title) {
  if (!isLoaded) {
    showFormMessage("Tasks are not loaded yet.");
    return;
  }
  if (title === "") {
    showFormMessage("Please enter a task title.");
    return;
  }
  showFormMessage("");
  tasks.push({ id: nextId, title: title, completed: false });
  nextId++;
  clearInput();
  renderTasks(tasks);
}

function toggleTask(id) {
  const task = tasks.find((t) => t.id === id);
  task.completed = !task.completed;
  renderTasks(tasks);
}

function deleteTask(id) {
  tasks = tasks.filter((t) => t.id !== id);
  renderTasks(tasks);
}

async function start() {
  showLoading();
  try {
    tasks = await fetchTasks();
    isLoaded = true;
    renderTasks(tasks);
  } catch (error) {
    console.log(error);
    showError("Sorry, the tasks could not be loaded. Check your internet and refresh the page.");
  }
}

onAddTask(addTask);
onToggleTask(toggleTask);
onDeleteTask(deleteTask);
start();