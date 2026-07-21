const formel = document.querySelector(".task-form");
const InputEL = document.querySelector(".Input");
const UlEl = document.querySelector(".task-list");

formel.addEventListener("submit", (event)=>{
event.preventDefault();
ToDoList();
});

const ToDoList = () => {
  let newtask = InputEL.value.trim();
  if (!newtask) return;

  const liEl = document.createElement("li");
  const taskTextEl = document.createElement("span");
  taskTextEl.className = "task-text";
  taskTextEl.textContent = newtask;
  liEl.appendChild(taskTextEl);

  const actionsEl = document.createElement("div");
  actionsEl.className = "task-actions";

  const checkBtnEl = document.createElement("button");
  checkBtnEl.type = "button";
  checkBtnEl.className = "icon-btn complete-btn";
  checkBtnEl.setAttribute("aria-label", "Mark complete");
  checkBtnEl.innerHTML = '<i class="fa-solid fa-square-check"></i>';

  const trashBtnEl = document.createElement("button");
  trashBtnEl.type = "button";
  trashBtnEl.className = "icon-btn delete-btn";
  trashBtnEl.setAttribute("aria-label", "Delete task");
  trashBtnEl.innerHTML = '<i class="fa-solid fa-trash"></i>';

  actionsEl.append(checkBtnEl, trashBtnEl);
  liEl.appendChild(actionsEl);
  UlEl.appendChild(liEl);
  InputEL.value = "";
};