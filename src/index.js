const formel = document.querySelector(".task-form");
const InputEL = document.querySelector(".Input");
const UlEl = document.querySelector(".task-list");

formel.addEventListener("submit", (event)=>{
event.preventDefault();
ToDoList();
});

const ToDoList = () => {
  let newtask = InputEL.value;
  const liEl = document.createElement("li");
  liEl.innertext = newtask;
  UlEl.appendChild(liEl)
  InputEL.value = "";
  const checkbtnEl = document.createElement("div")
  checkbtnEl.innerHTML = `
  <i class="fa-solid fa-square-check">
  `
  liEl.appendChild(checkbtnEl);
  const trashBtnEl =document.createElement("div");
  trashBtnEl.innerHTML = `
  <i class="fa-solid fa-trash">
  `
  liEl.appendChild(trashBtnEl);
} 