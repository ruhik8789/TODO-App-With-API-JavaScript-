import { state } from "./state.js";

export function renderTodos() {
    const todoList = document.getElementById("todoList");

    todoList.innerHTML = "";

    const filteredTodos = getFilteredTodos();

    if(!filteredTodos.length) {
        todoList.innerHTML = `
        <div class="empty-state">
        No todos found
        </div
        `;

        return;
    }

    filteredTodos.forEach(todo => {

        const card =
            createTodoCard(todo);

        todoList.appendChild(card);
    });

    updateStats();
}

function getFilteredTodos() {
    let todos = [...state.todos];

    if(state.filter === "active") {
        todos = todos.filter(todo => !todo.completed);
    }

    if(state.filter === "completed") {
        todos = todos.filter(todo => todo.completed);
    }

    if(state.searchTerm.trim()) {
        todos = todos.filter(todo => todo.title.toLowerCase().includes(state.searchTerm.toLowerCase()));
    }

    return todos;
}

function createTodoCard(todo) {

    const card =
        document.createElement("div");

    card.className =
        `todo-card ${todo.completed
            ? "completed"
            : ""
        }`;

    card.innerHTML = `
        <h3 class="todo-title">
            ${todo.title}
        </h3>

        <div class="todo-footer">

            <span class="
                badge
                ${todo.completed
            ? "completed"
            : "pending"
        }
            ">
                ${todo.completed
            ? "Completed"
            : "Pending"
        }
            </span>

            <div class="actions">

                <button
                    class="
                        action-btn
                        complete-btn
                    "
                    data-action="toggle"
                    data-id="${todo.id}"
                >
                    ✓
                </button>

                <button
                    class="
                        action-btn
                        delete-btn
                    "
                    data-action="delete"
                    data-id="${todo.id}"
                >
                    🗑
                </button>

            </div>

        </div>
    `;

    return card;
}


export function updateStats() {

    const total =
        state.todos.length;

    const completed =
        state.todos.filter(
            todo => todo.completed
        ).length;

    const pending =
        total - completed;

    document.getElementById(
        "totalTodos"
    ).textContent = total;

    document.getElementById(
        "completedTodos"
    ).textContent = completed;

    document.getElementById(
        "pendingTodos"
    ).textContent = pending;
}
