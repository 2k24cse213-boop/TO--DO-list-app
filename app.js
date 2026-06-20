/* ==========================
   STATE
========================== */

let todos =
JSON.parse(
localStorage.getItem("appleTodos")
) || [];

let currentFilter = "all";

let editingTaskId = null;

/* ==========================
   DOM ELEMENTS
========================== */

const todoList =
document.getElementById(
"todo-list"
);

const searchInput =
document.getElementById(
"searchInput"
);

const greeting =
document.getElementById(
"greeting"
);

const taskSummary =
document.getElementById(
"taskSummary"
);

const totalTasks =
document.getElementById(
"totalTasks"
);

const completedTasks =
document.getElementById(
"completedTasks"
);

const pendingTasks =
document.getElementById(
"pendingTasks"
);

const completionRate =
document.getElementById(
"completionRate"
);

const progressBar =
document.getElementById(
"progressBar"
);

/* ==========================
   ADD MODAL
========================== */

const taskModal =
document.getElementById(
"taskModal"
);

const openAddModal =
document.getElementById(
"openAddModal"
);

const saveTask =
document.getElementById(
"saveTask"
);

const cancelTask =
document.getElementById(
"cancelTask"
);

const taskInput =
document.getElementById(
"taskInput"
);

const taskCategory =
document.getElementById(
"taskCategory"
);

const taskPriority =
document.getElementById(
"taskPriority"
);

const taskDate =
document.getElementById(
"taskDate"
);

/* ==========================
   EDIT MODAL
========================== */

const editModal =
document.getElementById(
"editModal"
);

const editTaskInput =
document.getElementById(
"editTaskInput"
);

const updateTask =
document.getElementById(
"updateTask"
);

const cancelEdit =
document.getElementById(
"cancelEdit"
);

/* ==========================
   DARK MODE
========================== */

const themeToggle =
document.getElementById(
"themeToggle"
);

/* ==========================
   SAVE TODOS
========================== */

function saveTodos(){

localStorage.setItem(
"appleTodos",
JSON.stringify(todos)
);

}

/* ==========================
   GREETING
========================== */

function updateGreeting(){

const hour =
new Date().getHours();

let text = "";

if(hour < 12){

text = "Good Morning ☀️";

}
else if(hour < 18){

text = "Good Afternoon 🌤️";

}
else{

text = "Good Evening 🌙";

}

greeting.textContent =
text;

}

/* ==========================
   OPEN ADD MODAL
========================== */

function showAddModal(){

taskModal.style.display =
"flex";

}

/* ==========================
   CLOSE ADD MODAL
========================== */

function hideAddModal(){

taskModal.style.display =
"none";

taskInput.value = "";

taskDate.value = "";

}

/* ==========================
   ADD TASK
========================== */

function addTask(){

const text =
taskInput.value.trim();

if(text === "") return;

const task = {

id: Date.now(),

text: text,

category:
taskCategory.value,

priority:
taskPriority.value,

dueDate:
taskDate.value,

completed:false,

createdAt:
new Date()
.toLocaleString()

};

todos.push(task);

saveTodos();

hideAddModal();

renderTodos();

}

/* ==========================
   DELETE TASK
========================== */

function deleteTask(id){

todos =
todos.filter(
todo => todo.id !== id
);

saveTodos();

renderTodos();

}

/* ==========================
   TOGGLE COMPLETE
========================== */

function toggleTask(id){

todos = todos.map(todo => {

if(todo.id === id){

return {

...todo,

completed:
!todo.completed

};

}

return todo;

});

saveTodos();

renderTodos();

}

/* ==========================
   OPEN EDIT MODAL
========================== */

function openEditModal(id){

const task =
todos.find(
todo => todo.id === id
);

editingTaskId = id;

editTaskInput.value =
task.text;

editModal.style.display =
"flex";

}

/* ==========================
   UPDATE TASK
========================== */

function updateEditedTask(){

const task =
todos.find(
todo =>
todo.id === editingTaskId
);

if(!task) return;

task.text =
editTaskInput.value.trim();

saveTodos();

editModal.style.display =
"none";

renderTodos();

}

/* ==========================
   SEARCH FILTER
========================== */

function getFilteredTodos(){

let filtered =
[...todos];

if(currentFilter === "active"){

filtered =
filtered.filter(
todo =>
!todo.completed
);

}

if(currentFilter === "completed"){

filtered =
filtered.filter(
todo =>
todo.completed
);

}

const searchText =
searchInput.value
.toLowerCase();

filtered =
filtered.filter(todo =>

todo.text
.toLowerCase()
.includes(searchText)

);

return filtered;

}
/* ==========================
   STATS
========================== */

function updateStats(){

const total =
todos.length;

const completed =
todos.filter(
todo => todo.completed
).length;

const pending =
total - completed;

const percentage =
total === 0
? 0
: Math.round(
(completed / total) * 100
);

totalTasks.textContent =
total;

completedTasks.textContent =
completed;

pendingTasks.textContent =
pending;

completionRate.textContent =
percentage + "%";

taskSummary.textContent =
`You have ${pending} task(s) remaining`;

}

/* ==========================
   PROGRESS BAR
========================== */

function updateProgress(){

const completed =
todos.filter(
todo => todo.completed
).length;

const percentage =
todos.length === 0
? 0
: (completed / todos.length) * 100;

progressBar.style.width =
percentage + "%";

}

/* ==========================
   CATEGORY ICON
========================== */

function getCategoryIcon(category){

switch(category){

case "Study":
return "📚";

case "UPSC":
return "🎯";

case "Coding":
return "💻";

case "Personal":
return "🏠";

default:
return "📝";

}

}

/* ==========================
   PRIORITY CLASS
========================== */

function getPriorityClass(priority){

switch(priority){

case "High":
return "high";

case "Medium":
return "medium";

case "Low":
return "low";

default:
return "low";

}

}

/* ==========================
   RENDER TODOS
========================== */

function renderTodos(){

todoList.innerHTML = "";

const filteredTodos =
getFilteredTodos();

filteredTodos.forEach(todo => {

const li =
document.createElement("li");

li.className =
`todo-item ${
todo.completed
? "completed"
: ""
}`;

li.innerHTML = `

<div class="task-left">

<div
class="checkbox"
data-action="toggle"
data-id="${todo.id}">
</div>

<div>

<div class="task-text">
${todo.text}
</div>

<div class="task-meta">

${getCategoryIcon(
todo.category
)}
${todo.category}

•

📅 ${todo.dueDate || "No Date"}

</div>

</div>

<span
class="priority
${getPriorityClass(
todo.priority
)}">

${todo.priority}

</span>

</div>

<div class="actions">

<button
class="edit-btn"
data-action="edit"
data-id="${todo.id}">

Edit

</button>

<button
class="delete-btn"
data-action="delete"
data-id="${todo.id}">

Delete

</button>

</div>

`;

todoList.appendChild(li);

});

updateStats();

updateProgress();

}

/* ==========================
   FILTER BUTTONS
========================== */

document
.querySelectorAll(
".filter-btn"
)
.forEach(button => {

button.addEventListener(
"click",
function(){

document
.querySelectorAll(
".filter-btn"
)
.forEach(btn =>
btn.classList.remove(
"active"
)
);

this.classList.add(
"active"
);

currentFilter =
this.dataset.filter;

renderTodos();

}
);

});

/* ==========================
   SEARCH
========================== */

searchInput.addEventListener(
"input",
renderTodos
);

/* ==========================
   TASK EVENTS
========================== */

todoList.addEventListener(
"click",
function(e){

const action =
e.target.dataset.action;

const id =
Number(
e.target.dataset.id
);

if(action === "toggle"){

toggleTask(id);

}

if(action === "edit"){

openEditModal(id);

}

if(action === "delete"){

deleteTask(id);

}

}
);

/* ==========================
   ADD MODAL EVENTS
========================== */

openAddModal.addEventListener(
"click",
showAddModal
);

cancelTask.addEventListener(
"click",
hideAddModal
);

saveTask.addEventListener(
"click",
addTask
);

/* ==========================
   EDIT MODAL EVENTS
========================== */

cancelEdit.addEventListener(
"click",
function(){

editModal.style.display =
"none";

}
);

updateTask.addEventListener(
"click",
updateEditedTask
);

/* ==========================
   CLOSE MODAL OUTSIDE CLICK
========================== */

window.addEventListener(
"click",
function(e){

if(e.target === taskModal){

hideAddModal();

}

if(e.target === editModal){

editModal.style.display =
"none";

}

}
);

/* ==========================
   DARK MODE
========================== */

const savedTheme =
localStorage.getItem(
"theme"
);

if(savedTheme === "dark"){

document.body.classList.add(
"dark"
);

themeToggle.textContent =
"☀️";

}

themeToggle.addEventListener(
"click",
function(){

document.body.classList.toggle(
"dark"
);

const isDark =
document.body.classList.contains(
"dark"
);

if(isDark){

themeToggle.textContent =
"☀️";

localStorage.setItem(
"theme",
"dark"
);

}
else{

themeToggle.textContent =
"🌙";

localStorage.setItem(
"theme",
"light"
);

}

}
);

/* ==========================
   INITIAL LOAD
========================== */

updateGreeting();

renderTodos();