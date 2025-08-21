function addTask() {
  let taskInput = document.getElementById("task");
  let taskValue = taskInput.value.trim();

  if (taskValue === "") {
    alert("Please enter a task!");
    return;
  }

  let li = document.createElement("li");

  li.innerHTML = `
    <span>${taskValue}</span>
    <div class="buttons">
      <button class="complete" onclick="completeTask(this)">Complete</button>
      <button class="delete" onclick="deleteTask(this)">Delete</button>
    </div>
  `;

  document.getElementById("taskList").appendChild(li);

  taskInput.value = ""; // Clear input
}

function completeTask(button) {
  let taskItem = button.parentElement.parentElement;
  taskItem.classList.toggle("completed");
}

function deleteTask(button) {
  button.parentElement.parentElement.remove();
}
