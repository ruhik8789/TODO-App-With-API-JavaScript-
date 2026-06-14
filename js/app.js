import { getTodos }
    from "./api.js";

import { state }
    from "./state.js";

import {
    renderTodos
}
    from "./ui.js";

import {
    debounce,
    showToast,
    showLoader,
    hideLoader,
    initializeTheme,
    toggleTheme
}
    from "./utils.js";

const todoInput =
    document.getElementById(
        "todoInput"
    );

const addTodoBtn =
    document.getElementById(
        "addTodoBtn"
    );

const searchInput =
    document.getElementById(
        "searchInput"
    );

const todoList =
    document.getElementById(
        "todoList"
    );

const filterButtons =
    document.querySelectorAll(
        ".filter-btn"
    );

const themeToggle =
    document.getElementById(
        "themeToggle"
    );

/* -------------------
   APP INIT
------------------- */

async function init() {

    initializeTheme(
        state.isDarkMode
    );

    try {

        showLoader();

        const todos =
            await getTodos();

        state.todos =
            todos.map(todo => ({
                id: todo.id,
                title: todo.title,
                completed:
                    todo.completed
            }));

        renderTodos();

    } catch (error) {

        console.error(error);

        showToast(
            "Failed to load todos"
        );

    } finally {

        hideLoader();
    }
}

init();

/* -------------------
   ADD TODO
------------------- */

function addTodo() {

    const title =
        todoInput.value.trim();

    if (!title) {

        showToast(
            "Enter a todo"
        );

        return;
    }

    const newTodo = {

        id: Date.now(),

        title,

        completed: false
    };

    state.todos.unshift(
        newTodo
    );

    todoInput.value = "";

    renderTodos();

    showToast(
        "Todo Added"
    );
}

addTodoBtn.addEventListener(
    "click",
    addTodo
);

todoInput.addEventListener(
    "keypress",
    event => {

        if (
            event.key === "Enter"
        ) {

            addTodo();
        }
    }
);

/* -------------------
   SEARCH
------------------- */

searchInput.addEventListener(
    "input",

    debounce(event => {

        state.searchTerm =
            event.target.value;

        renderTodos();

    }, 300)
);

/* -------------------
   FILTER
------------------- */

filterButtons.forEach(button => {

    button.addEventListener(
        "click",
        () => {

            filterButtons.forEach(
                btn =>
                    btn.classList.remove(
                        "active"
                    )
            );

            button.classList.add(
                "active"
            );

            state.filter =
                button.dataset.filter;

            renderTodos();
        }
    );
});

/* -------------------
   EVENT DELEGATION
------------------- */

todoList.addEventListener(
    "click",
    event => {

        const action =
            event.target.dataset.action;

        const id =
            Number(
                event.target.dataset.id
            );

        if (!action) return;

        if (
            action === "toggle"
        ) {

            toggleTodo(id);
        }

        if (
            action === "delete"
        ) {

            deleteTodo(id);
        }
    }
);

/* -------------------
   TOGGLE TODO
------------------- */

function toggleTodo(id) {

    const todo =
        state.todos.find(
            todo => todo.id === id
        );

    if (!todo) return;

    todo.completed =
        !todo.completed;

    renderTodos();

    showToast(
        todo.completed
            ? "Marked Complete"
            : "Marked Pending"
    );
}

/* -------------------
   DELETE TODO
------------------- */

function deleteTodo(id) {

    state.todos =
        state.todos.filter(
            todo => todo.id !== id
        );

    renderTodos();

    showToast(
        "Todo Deleted"
    );
}

/* -------------------
   DARK MODE
------------------- */

themeToggle.addEventListener(
    "click",
    () => {

        const isDark =
            toggleTheme();

        themeToggle.textContent =
            isDark
                ? "☀️"
                : "🌙";
    }
);
