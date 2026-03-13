function addTask() {
  const taskInput = document.getElementById("taskInput");
  const taskTimeInput = document.getElementById("taskTime");
  const pendingList = document.getElementById("pendingList");

  if (!taskInput || !taskTimeInput || !pendingList) return;

  const taskText = taskInput.value.trim();
  const taskTimeValue = taskTimeInput.value;

  if (taskText === "") {
    alert("Please enter a task.");
    return;
  }

  const taskItem = document.createElement("li");
  taskItem.className = "task-item";

  const details = document.createElement("div");
  details.className = "task-details";

  const formattedTime = taskTimeValue
    ? new Date(taskTimeValue).toLocaleString("en-IN", {
        dateStyle: "medium",
        timeStyle: "short",
      })
    : "No time specified";

  details.innerHTML = `<strong>${taskText}</strong><br><span class="task-time">${formattedTime}</span>`;

  const actions = document.createElement("div");
  actions.className = "task-actions";

  const completeBtn = document.createElement("button");
  completeBtn.innerText = "Done";
  completeBtn.onclick = () => markAsCompleted(taskItem, details);

  const editBtn = document.createElement("button");
  editBtn.innerText = "Edit";
  editBtn.onclick = () => {
    const newTask = prompt("Edit task:", taskText);
    if (newTask !== null && newTask.trim() !== "") {
      details.innerHTML = `<strong>${newTask.trim()}</strong><br><span class="task-time">${formattedTime}</span>`;
    }
  };

  const deleteBtn = document.createElement("button");
  deleteBtn.innerText = "Delete";
  deleteBtn.onclick = () => {
    taskItem.remove();
  };

  actions.appendChild(completeBtn);
  actions.appendChild(editBtn);
  actions.appendChild(deleteBtn);

  taskItem.appendChild(details);
  taskItem.appendChild(actions);
  pendingList.appendChild(taskItem);

  taskInput.value = "";
  taskTimeInput.value = "";
}

function markAsCompleted(taskItem, details) {
  const completedList = document.getElementById("completedList");
  if (!completedList) return;

  const newItem = taskItem.cloneNode(true);
  const actions = newItem.querySelector(".task-actions");
  if (actions) {
    actions.innerHTML = "";

    const deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";
    deleteBtn.onclick = () => {
      newItem.remove();
    };

    actions.appendChild(deleteBtn);
  }

  taskItem.remove();
  completedList.appendChild(newItem);
}
