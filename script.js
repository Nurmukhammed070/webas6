console.log("Name: Nurmukhammed");
console.log("Group: SE-2430");
alert("Hello, JavaScript World!");

let studentName = "Nurmukhammed";
let age = 18;
let group = "SE-2430";
let isStudent = true;
console.log(`Student: ${studentName}, Age: ${age}, Group: ${group}, Active: ${isStudent}`);
console.log("Group " + group + " rules!");


const changeBtn = document.getElementById("changeBtn");
const changeText = document.getElementById("changeText");
let toggled = false;

changeBtn.addEventListener("click", () => {
  toggled = !toggled;
  changeText.textContent = toggled
    ? "The paragraph text has changed!"
    : "Click the button to change this text!";
});

const styleBox = document.getElementById("styleBox");
let colorToggled = false;
let fontToggled = false;

document.getElementById("colorBtn").addEventListener("click", () => {
  colorToggled = !colorToggled;
  styleBox.style.backgroundColor = colorToggled ? "#a5d6a7" : "#e0e0e0";
});

document.getElementById("fontBtn").addEventListener("click", () => {
  fontToggled = !fontToggled;
  styleBox.style.fontSize = fontToggled ? "20px" : "16px";
});

const addItemBtn = document.getElementById("addItemBtn");
const removeItemBtn = document.getElementById("removeItemBtn");
const itemList = document.getElementById("itemList");

addItemBtn.addEventListener("click", () => {
  const li = document.createElement("li");
  li.textContent = "Item " + (itemList.children.length + 1);
  itemList.appendChild(li);
});

removeItemBtn.addEventListener("click", () => {
  if (itemList.lastChild) itemList.removeChild(itemList.lastChild);
});


const mouseBox = document.getElementById("mouseBox");
mouseBox.addEventListener("mouseover", () => {
  mouseBox.style.backgroundColor = "#81d4fa";
  mouseBox.textContent = "Mouse Over!";
});
mouseBox.addEventListener("mouseout", () => {
  mouseBox.style.backgroundColor = "lightgray";
  mouseBox.textContent = "Hover over me!";
});

const keyInput = document.getElementById("keyInput");
const liveOutput = document.getElementById("liveOutput");
keyInput.addEventListener("keyup", () => {
  liveOutput.textContent = keyInput.value;
});

function calculate(op) {
  const num1 = parseFloat(document.getElementById("num1").value);
  const num2 = parseFloat(document.getElementById("num2").value);
  let result = "";

  if (isNaN(num1) || isNaN(num2)) {
    result = "Enter valid numbers!";
  } else {
    switch (op) {
      case "add": result = num1 + num2; break;
      case "subtract": result = num1 - num2; break;
      case "multiply": result = num1 * num2; break;
      case "divide": result = num2 === 0 ? "Cannot divide by zero!" : num1 / num2; break;
    }
  }
  document.getElementById("calcResult").textContent = result;
}


const taskForm = document.getElementById('taskForm');
const taskList = document.getElementById('taskList');
const titleInput = document.getElementById('title');
const descInput = document.getElementById('description');
let tasks = [];

taskForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const title = titleInput.value.trim();
  const desc = descInput.value.trim();

  if (!title || !desc) {
    alert("Please fill out both fields!");
    return;
  }

  const task = { title, desc, completed: false };
  tasks.push(task);
  renderTasks();
  taskForm.reset();
});

function renderTasks() {
  taskList.innerHTML = "";
  tasks.forEach((task, i) => {
    const li = document.createElement("li");
    li.className = "task-item" + (task.completed ? " completed" : "");
    li.innerHTML = `
      <strong>${task.title}</strong><br>
      <small>${task.desc}</small>
      <button class="delete-btn" onclick="deleteTask(${i})">✕</button>
    `;
    li.addEventListener("click", () => toggleComplete(i));
    taskList.appendChild(li);
  });
}

function deleteTask(i) {
  tasks.splice(i, 1);
  renderTasks();
}

function toggleComplete(i) {
  tasks[i].completed = !tasks[i].completed;
  renderTasks();
}