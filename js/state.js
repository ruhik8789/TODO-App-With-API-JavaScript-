export const state = {
    todos: [],
    filter: "all",
    searchTerm: "",
    isDarkMode: localStorage.getItem("theme") === "dark"
}
