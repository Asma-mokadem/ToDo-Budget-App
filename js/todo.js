const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");
const taskError = document.getElementById("taskError");
const tasksLeft = document.getElementById("tasksLeft");
const filterAll = document.getElementById("filterAll");
const filterActive = document.getElementById("filterActive");
const filterCompleted = document.getElementById("filterCompleted");
const clearCompleted = document.getElementById("clearCompleted");

//enregistrer les taches 
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Ajouter tache
addTaskBtn.addEventListener("click", () => {
    const taskText = taskInput.value.trim();
    if (taskText === "") {
        taskError.textContent = "Please enter a task!";
        return;
    }
    taskError.textContent = "";
    tasks.push({ text: taskText, completed: false });
    taskInput.value = "";
    saveTasks();
    renderTasks();
});
// Rendu des tâches
function renderTasks(filter = "all") {
    taskList.innerHTML = "";
    let filteredTasks = tasks;
    if (filter === "active") filteredTasks = tasks.filter(t => !t.completed);
    if (filter === "completed") filteredTasks = tasks.filter(t => t.completed);

    filteredTasks.forEach((task, index) => {
        const li = document.createElement("li");
        li.className = "list-group-item";
        if (task.completed) li.classList.add("completed");

        li.innerHTML = `
            <span>${task.text}</span>
            <div>
                <button class="btn btn-sm btn-outline-success toggleBtn">✔</button>
                <button class="btn btn-sm btn-outline-danger deleteBtn">✖</button>
            </div>
        `;

        // Toggle completion
        li.querySelector(".toggleBtn").addEventListener("click", () => {
            // Mettre à jour l'état dans le tableau global
            const globalIndex = tasks.findIndex(t => t === task);
            tasks[globalIndex].completed = !tasks[globalIndex].completed;
            saveTasks();
            renderTasks(filter);
        });

        // Supprimer tache
        li.querySelector(".deleteBtn").addEventListener("click", () => {
            const globalIndex = tasks.findIndex(t => t === task);
            tasks.splice(globalIndex, 1);
            saveTasks();
            renderTasks(filter);
        });

        taskList.appendChild(li);
    });

    updateTasksLeft();
}

// Compter tâches restantes
function updateTasksLeft() {
    const left = tasks.filter(t => !t.completed).length;
    tasksLeft.textContent = `${left} task${left !== 1 ? 's' : ''} left`;
}

// Filtres
filterAll.addEventListener("click", () => renderTasks("all"));
filterActive.addEventListener("click", () => renderTasks("active"));
filterCompleted.addEventListener("click", () => renderTasks("completed"));

clearCompleted.addEventListener("click", () => {
    tasks = tasks.filter(t => !t.completed);
    saveTasks();
    renderTasks();
});
renderTasks();
