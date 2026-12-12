
const API_URL = "https://6b1d216c7373e3cd83ecf3bb.mockapi.io/todos";

// Get HTML elements
const todoForm = document.getElementById("todoForm");
const todoName = document.getElementById("todoName");
const todoDescription = document.getElementById("todoDescription");

const pendingTasks = document.getElementById("pendingTasks");
const completedTasks = document.getElementById("completedTasks");

// GET: Fetch all todos from MockAPI
async function fetchTodos() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Failed to fetch todos");
        }

        const todos = await response.json();

        displayTodos(todos);

    } catch (error) {
        console.error("Error fetching todos:", error);
        alert("Unable to load tasks. Please check your API.");
    }
}

// Display pending and completed tasks
function displayTodos(todos) {

    pendingTasks.innerHTML = "";
    completedTasks.innerHTML = "";

    const pending = todos.filter(todo => !todo.isDone);
    const completed = todos.filter(todo => todo.isDone);

    if (pending.length === 0) {
        pendingTasks.innerHTML =
            '<p class="empty-message">No pending tasks. Great job!</p>';
    }

    if (completed.length === 0) {
        completedTasks.innerHTML =
            '<p class="empty-message">No completed tasks yet.</p>';
    }

    pending.forEach(todo => {
        pendingTasks.appendChild(createTaskCard(todo));
    });

    completed.forEach(todo => {
        completedTasks.appendChild(createTaskCard(todo));
    });
}

// Create an individual task card
function createTaskCard(todo) {

    const card = document.createElement("div");

    card.className = todo.isDone
        ? "task-card completed"
        : "task-card";

    // Task information
    const info = document.createElement("div");
    info.className = "task-info";

    const title = document.createElement("h3");
    title.textContent = todo.name;

    const description = document.createElement("p");
    description.textContent = todo.description;

    info.appendChild(title);
    info.appendChild(description);

    // Action buttons
    const actions = document.createElement("div");
    actions.className = "task-actions";

    // Complete button (only for pending tasks)
    if (!todo.isDone) {

        const completeBtn = document.createElement("button");

        completeBtn.className = "complete-btn";
        completeBtn.textContent = "✓";
        completeBtn.title = "Mark as completed";

        completeBtn.addEventListener("click", function () {
            markAsDone(todo);
        });

        actions.appendChild(completeBtn);
    }

    // Delete button
    const deleteBtn = document.createElement("button");

    deleteBtn.className = "delete-btn";
    deleteBtn.textContent = "✕";
    deleteBtn.title = "Delete task";

    deleteBtn.addEventListener("click", function () {
        deleteTodo(todo.id);
    });

    actions.appendChild(deleteBtn);

    card.appendChild(info);
    card.appendChild(actions);

    return card;
}

// POST: Add a new todo
todoForm.addEventListener("submit", async function (event) {

    event.preventDefault();

    const name = todoName.value.trim();
    const description = todoDescription.value.trim();

    if (!name || !description) {
        alert("Please enter both task name and description.");
        return;
    }

    const newTodo = {
        name: name,
        description: description,
        isDone: false
    };

    try {

        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                