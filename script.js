const taskInput = document.getElementById("taskInput");
const dateInput = document.getElementById("dateInput");
const timeInput = document.getElementById("timeInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

let editItem = null;

addBtn.addEventListener("click", () => {
  const taskText = taskInput.value.trim();
  const date = dateInput.value;
  const time = timeInput.value;

  if (taskText === "") return;

  if (editItem) {
    editItem.querySelector(".text").textContent = taskText;
    editItem.querySelector(".task-info").textContent = `${date} ${time}`;
    editItem = null;
    addBtn.textContent = "Add";
  } else {
    addTask(taskText, date, time);
  }

  taskInput.value = "";
  dateInput.value = "";
  timeInput.value = "";
});

function addTask(text, date, time) {
  if (document.querySelector(".empty")) {
    taskList.innerHTML = "";
  }

  const li = document.createElement("li");

  li.innerHTML = `
    <div>
      <div class="text">${text}</div>
      <div class="task-info">${date} ${time}</div>
    </div>
    <div class="actions">
      <button class="done">✔</button>
      <button class="edit">✎</button>
      <button class="delete">🗑</button>
    </div>
  `;

  li.querySelector(".done").onclick = () => {
    li.classList.toggle("completed");
  };

  li.querySelector(".edit").onclick = () => {
    taskInput.value = text;
    editItem = li;
    addBtn.textContent = "Update";
  };

  li.querySelector(".delete").onclick = () => {
    li.remove();
    if (taskList.children.length === 0) {
      taskList.innerHTML = `<li class="empty">No tasks added</li>`;
    }
  };

  taskList.appendChild(li);
}
