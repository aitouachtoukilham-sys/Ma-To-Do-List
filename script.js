let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function addTask() {
  let input = document.getElementById("taskInput");
  let taskText = input.value.trim();

  if (taskText === "") {
    alert("");
    return;
  }

  tasks.push({ text: taskText, completed: false });

  saveTasks();
  displayTasks();
  input.value = "";
}

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function displayTasks() {
  let list = document.getElementById("tasklist");
  list.innerHTML = "";

  tasks.forEach((task, index) => {
    let li = document.createElement("li");

    // ✅ checkbox
    let checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;

    checkbox.onchange = function () {
      tasks[index].completed = checkbox.checked;
      saveTasks();
    };

    let span = document.createElement("span");
    span.textContent = task.text;

    if (task.completed) {
      span.style.textDecoration = "line-through";
      span.style.color = "gray";
    }
span.onclick=function () {
  span.classList.toggle("completed");

}
    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "X";
    deleteBtn.onclick = function () {
      tasks.splice(index, 1);
      saveTasks();
      displayTasks();
    };

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteBtn);
    list.appendChild(li);
  });
}

window.onload = function () {
  displayTasks();
}