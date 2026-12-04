// api.js: talks to the API only
const API_URL = "https://jsonplaceholder.typicode.com/todos?_limit=10";

export async function fetchTasks() {
  const response = await fetch(API_URL);

  // fetch does not fail on 404 or 500, so we check it ourselves
  if (!response.ok) {
    throw new Error("Request failed");
  }

  return response.json();
}