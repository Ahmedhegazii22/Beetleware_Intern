import { HttpClient } from "./httpClient.js";

const api = new HttpClient({
  baseURL: "https://jsonplaceholder.typicode.com",
});

const input = document.getElementById("todoInput");
const list = document.getElementById("list");
const add = document.getElementById("addBtn");

// load todos
async function loadTodos() {
  const todos = await api.get("/todos?_limit=5");
  list.innerHTML = "";
  todos.forEach((t) => {
    const li = document.createElement("li");
    li.textContent = t.title;
    list.appendChild(li);
  });
}
loadTodos();

// add todo
add.onclick = async () => {
  const title = input.value.trim();
  if (!title) return;

  const newTodo = await api.post("/todos", { title, completed: false });

  const li = document.createElement("li");
  li.textContent = newTodo.title;
  list.appendChild(li);

  input.value = "";
};
