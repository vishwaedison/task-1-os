function addTask() {
    let taskInput = document.getElementById("taskInput");
    let taskText = taskInput.value.trim();

    if (taskText === "") return;

    let time = new Date().toLocaleString();

    let li = document.createElement("li");
    li.innerHTML = `
        <strong>${taskText}</strong>
        <div class="task-time">Added: ${time}</div>
        <div class="actions">
            <button onclick="completeTask(this)">✔</button>
            <button onclick="editTask(this)">✏</button>
            <button onclick="deleteTask(this)">🗑</button>
        </div>
    `;

    document.getElementById("pendingTasks").appendChild(li);
    taskInput.value = "";
}

function completeTask(btn) {
    let li = btn.parentElement.parentElement;
    let time = new Date().toLocaleString();
    li.querySelector(".task-time").innerText = "Completed: " + time;
    document.getElementById("completedTasks").appendChild(li);
}

function editTask(btn) {
    let li = btn.parentElement.parentElement;
    let taskName = li.querySelector("strong");
    let newTask = prompt("Edit task:", taskName.innerText);
    if (newTask !== null) taskName.innerText = newTask;
}

function deleteTask(btn) {
    let li = btn.parentElement.parentElement;
    li.remove();
}
