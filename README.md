# 🚀 Todo Dashboard (Vanilla JavaScript)

A modern, responsive Todo Dashboard built using **Vanilla JavaScript (ES6 Modules)**, HTML, and CSS.

This project demonstrates how frontend frameworks like Angular and React work under the hood by implementing state management, component-like rendering, API integration, event delegation, debouncing, dark mode, and responsive UI using only native JavaScript.

---

## 📸 Preview

### Features Included

✅ Fetch Todos from API

✅ Add Todo

✅ Delete Todo

✅ Mark Todo as Complete/Pending

✅ Search Todos

✅ Filter Todos (All / Active / Completed)

✅ Statistics Dashboard

✅ Dark Mode

✅ Toast Notifications

✅ Loading Spinner

✅ Responsive Design

✅ Modular Architecture

---

## 🛠️ Tech Stack

- HTML5
- CSS3
- JavaScript (ES6+)
- Fetch API
- ES Modules

---

## 📁 Project Structure

```text
todo-app/
│
├── index.html
│
├── css/
│   ├── variables.css
│   └── style.css
│
├── js/
│   ├── app.js
│   ├── api.js
│   ├── state.js
│   ├── ui.js
│   └── utils.js
│
└── assets/
```

---

## 🎯 Features

### 1. API Integration

Todos are fetched from:

https://jsonplaceholder.typicode.com/todos

The application loads sample todo data during initialization and stores it in a centralized state.

---

### 2. State Management

A dedicated `state.js` file acts as the application's single source of truth.

```javascript
export const state = {
    todos: [],
    filter: "all",
    searchTerm: "",
    isDarkMode: false
};
```

This mimics:

- React's `useState`
- Angular Signals
- Redux Store
- NgRx Store

---

### 3. Search Functionality

Users can search todos in real-time.

To improve performance, the search input uses:

```javascript
debounce()
```

This prevents unnecessary re-rendering while typing.

---

### 4. Filtering

Available filters:

- All
- Active
- Completed

Filtering is handled completely on the client side.

---

### 5. Statistics Dashboard

Displays:

- Total Tasks
- Completed Tasks
- Pending Tasks

Statistics automatically update whenever todos are added, deleted, or updated.

---

### 6. Dark Mode

Theme preference is stored using:

```javascript
localStorage
```

The selected theme persists across browser refreshes.

---

### 7. Toast Notifications

Provides instant user feedback for:

- Todo Added
- Todo Deleted
- Todo Completed
- Error Messages

---

### 8. Responsive Design

The UI is fully responsive and works across:

- Desktop
- Tablet
- Mobile Devices

---

## 🏗️ Architecture

The application follows a modular architecture similar to modern frontend frameworks.

```text
app.js
│
├── api.js
│
├── state.js
│
├── ui.js
│
└── utils.js
```

### Responsibilities

#### api.js

Handles all API-related operations.

#### state.js

Stores application state.

#### ui.js

Responsible for rendering UI components.

#### utils.js

Contains reusable helper functions:

- Debounce
- Loader
- Toast
- Theme Management

#### app.js

Application entry point.

Handles:

- Initialization
- Event Listeners
- Business Logic

---

## ⚡ Key JavaScript Concepts Demonstrated

### ES Modules

```javascript
import { fetchTodos } from "./api.js";
```

### Async / Await

```javascript
const todos = await fetchTodos();
```

### Event Delegation

```javascript
todoList.addEventListener("click", handler);
```

### Debouncing

```javascript
debounce(searchHandler, 300);
```

### DOM Manipulation

```javascript
document.createElement();
appendChild();
innerHTML;
```

### State Management

```javascript
state.todos = todos;
```

---

## 🚀 Getting Started

### Clone Repository

```bash
git clone https://github.com/your-username/todo-dashboard.git
```

### Open Project

```bash
cd todo-dashboard
```

### Run Project

Since ES Modules are used:

```html
<script type="module"></script>
```

the project must be served through a local server.

Recommended:

### VS Code Live Server

1. Install Live Server Extension
2. Right Click `index.html`
3. Click:

```text
Open With Live Server
```

---

## 📚 What I Learned

While building this project, I explored:

- Modular JavaScript Architecture
- State Management Without Frameworks
- API Integration
- Async Programming
- Event Delegation
- Debouncing
- Responsive UI Design
- Dark Mode Implementation
- Local Storage
- Clean Code Practices

---

## 🎯 Interview Topics Covered

This project demonstrates practical implementation of:

- JavaScript Fundamentals
- Closures
- Async/Await
- Promises
- Fetch API
- DOM Manipulation
- Event Delegation
- Debounce
- State Management
- Responsive Design
- Error Handling
- Local Storage
- Modular Architecture

---

## 🔮 Future Enhancements

Potential improvements:

- Edit Todo
- Drag & Drop Sorting
- Infinite Scrolling
- Pagination
- Backend Integration
- User Authentication
- Optimistic Updates
- Offline Support
- Unit Testing
- TypeScript Migration

---

## 👨‍💻 Author

Built with ❤️ using Vanilla JavaScript.

If you found this project useful, feel free to ⭐ the repository.
