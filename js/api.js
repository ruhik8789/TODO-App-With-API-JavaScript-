const BASE_URL = 'https://jsonplaceholder.typicode.com';

export async function getTodos() {
    const response = await fetch(`${BASE_URL}/todos?_limit=10`);

    if (!response.ok) {
        throw new Error("Failed to fetch todos");
    }

    return response.json();
}