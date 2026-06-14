export function debounce(callback, delay) {
    let timer = 0;

    return (...args) => {
        clearTimeout(timer);

        timer = setTimeout(() => {
            callback(...args);
        }, delay);
    };
}

export function showToast(message) {
    const toast = document.getElementById("toast");
    toast.textContent = message;
    toast.classList.add("show");
    setTimeout(() => {
        toast.classList.remove("show");
    }, 2500);
}

export function showLoader() {
    document.getElementById("loader").classList.remove("hidden");
}

export function hideLoader() {
    document.getElementById("loader").classList.add("hidden");
}

export function initializeTheme(isDark) {
    if(isDark) {
        document.body.classList.add("dark");
    }
}

export function toggleTheme() {
    document.body.classList.toggle("dark");

    const isDark = document.body.classList.contains("dark");

    localStorage.setItem("theme", isDark ? "dark" : "light");

    return isDark;
}