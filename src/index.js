const STORAGE_KEY = "todo-list-items";
const formel = document.querySelector(".task-form");
const InputEL = document.querySelector(".Input");
const UlEl = document.querySelector(".task-list");

const getStoredTasks = () => {
  try {
    const storedTasks = localStorage.getItem(STORAGE_KEY);
    return storedTasks ? JSON.parse(storedTasks) : [];
  } catch (error) {
    console.error("Unable to read tasks from localStorage", error);
    return [];
  }
};

const saveTasks = (tasks) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
};

let tasks = getStoredTasks();

if (tasks.length === 0) {
  tasks = [
    { text: "Buy milk", completed: false },
    { text: "Call David", completed: false }
  ];
  saveTasks(tasks);
}

const createTaskElement = (task, index) => {
  const liEl = document.createElement("li");
  liEl.className = task.completed ? "checked completed" : "checked";

  const taskTextEl = document.createElement("span");
  taskTextEl.className = "task-text";
  taskTextEl.textContent = task.text;
  liEl.appendChild(taskTextEl);

  const actionsEl = document.createElement("div");
  actionsEl.className = "task-actions";

  const checkBtnEl = document.createElement("button");
  checkBtnEl.type = "button";
  checkBtnEl.className = "icon-btn complete-btn";
  checkBtnEl.setAttribute("aria-label", task.completed ? "Mark incomplete" : "Mark complete");
  checkBtnEl.innerHTML = '<i class="fa-solid fa-square-check"></i>';

  const trashBtnEl = document.createElement("button");
  trashBtnEl.type = "button";
  trashBtnEl.className = "icon-btn delete-btn";
  trashBtnEl.setAttribute("aria-label", "Delete task");
  trashBtnEl.innerHTML = '<i class="fa-solid fa-trash"></i>';

  actionsEl.append(checkBtnEl, trashBtnEl);
  liEl.appendChild(actionsEl);
  UlEl.appendChild(liEl);

  checkBtnEl.addEventListener("click", () => {
    tasks[index].completed = !tasks[index].completed;
    saveTasks(tasks);
    renderTasks();
  });

  trashBtnEl.addEventListener("click", () => {
    tasks.splice(index, 1);
    saveTasks(tasks);
    renderTasks();
  });
};

const renderTasks = () => {
  UlEl.innerHTML = "";
  tasks.forEach((task, index) => createTaskElement(task, index));
};

const ToDoList = () => {
  const newtask = InputEL.value.trim();
  if (!newtask) return;

  tasks.push({ text: newtask, completed: false });
  saveTasks(tasks);
  renderTasks();
  InputEL.value = "";
};

formel.addEventListener("submit", (event) => {
  event.preventDefault();
  ToDoList();
});

renderTasks();

