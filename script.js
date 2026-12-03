
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {
    const input = document.getElementById("taskInput");
    const text = input.value.trim();

    if (text === "") {
        alert("Enter a task!");
        return;
    }

    tasks.push({
        id: Date.now(),
        text: text,
        completed: false
    });

    input.value = "";
    saveTasks();
    displayTasks();
}

function toggleTask(id) {
    const task = tasks.find(t => t.id === id);
    task.completed = !task.completed;

    saveTasks();
    displayTasks();
}

function deleteTask(id) {
    tasks = tasks.filter(t => t.id !== id);

    saveTasks();
    displayTasks();
}

function editTask(id) {
    const task = tasks.find(t => t.id === id);
    const updated = prompt("Edit your task:", task.text);

    if (updated !== null && updated.trim() !== "") {
        task.text = updated.trim();
        saveTasks();
        displayTasks();
    }
}

function filterTasks(filter) {
    currentFilter = filter;
    displayTasks();
}

function clearCompleted() {
    tasks = tasks.filter(t => !t.completed);

    saveTasks();
    displayTasks();
}

function updateProgress() {
    const completed = tasks.filter(t => t.completed).length;
    const total = tasks.length;

    const percentage = total === 0 ? 0 : completed / total * 100;

    document.getElementById("progress").style.width =
        percentage + "%";

    document.getElementById("progressText").textContent =
        `${completed} of ${total} completed`;
}

function displayTasks() {
    const list = document.getElementById("taskList");
    list.innerHTML = "";

    const filtered = tasks.filter(task => {
        if (currentFilter === "pending")
            return !task.completed;

        if (currentFilter === "completed")
            return task.completed;

        return true;
    });

    filtered.forEach(task => {
        const li = document.createElement("li");

        if (task.completed)
            li.classList.add("completed");

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;
        checkbox.onchange = () => toggleTask(task.id);

        const span = document.createElement("span");
        span.textContent = task.text;

        const edit = document.createElement("button");
        edit.textContent = "Edit";
        edit.className = "edit-btn";
        edit.onclick = () => editTask(task.id);

        const del = document.createElement("button");
        del.textContent = "Delete";
        del.className = "delete-btn";
        del.onclick = () => deleteTask(task.id);

        li.append(checkbox, span, edit, del);
        list.appendChild(li);
    });

    updateProgress();
}

document.getElementById("taskInput")
    .addEventListener("keydown", event => {
        if (event.key === "Enter")
            addTask();
    });

displayTasks();
