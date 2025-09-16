const taskInput = document.getElementById("task-input");
const addTaskBtn = document.getElementById("add-btn");
const taskList = document.getElementById("task-list");
const taskTemplate = document.getElementById("task-template");

addTaskBtn.addEventListener("click", (e) => {
  e.preventDefault(); 
  const taskText = taskInput.value.trim();

  if (taskText === "") {
    alert("Please enter a task!");
    return;
  }

  addTask(taskText);
  taskInput.value = "";
});

function addTask(taskText) {
  const li = taskTemplate.content.cloneNode(true);
  const listItem = li.querySelector("li");
  const title = li.querySelector(".task-title");
  const checkbox = li.querySelector(".toggle-checkbox");
  const editBtn = li.querySelector(".edit-btn");
  const deleteBtn = li.querySelector(".delete-btn");

  title.textContent = taskText;

  checkbox.addEventListener("change", () => {
    title.classList.toggle("completed", checkbox.checked);
  });

  editBtn.addEventListener("click", () => {
    const newTask = prompt("Edit task:", title.textContent);
    if (newTask !== null && newTask.trim() !== "") {
      title.textContent = newTask.trim();
    }
  });

  deleteBtn.addEventListener("click", () => {
    taskList.removeChild(listItem);
  });

  taskList.appendChild(li);
}
