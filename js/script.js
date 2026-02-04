const form = document.getElementById("todoForm");
const taskInput = document.getElementById("taskInput");
const dateInput = document.getElementById("dateInput");
const todoList = document.getElementById("todoList");
const filterStatus = document.getElementById("filterStatus");
const deleteAll = document.getElementById("deleteAll");

let todos = [];

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const task = taskInput.value.trim();
  const date = dateInput.value;

  if (!task || !date) {
    alert("Isi semua data dulu!");
    return;
  }

  todos.push({
    id: Date.now(),
    task,
    date,
    done: false
  });

  form.reset();
  render();
});

function render() {
  todoList.innerHTML = "";

  const filter = filterStatus.value;

  const filtered = todos.filter(todo => {
    if (filter === "done") return todo.done;
    if (filter === "pending") return !todo.done;
    return true;
  });

  filtered.forEach(todo => {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td class="${todo.done ? "done" : ""}">${todo.task}</td>
      <td>${todo.date}</td>
      <td>${todo.done ? "Selesai" : "Belum"}</td>
      <td>
        <button onclick="toggle(${todo.id})">✔</button>
        <button onclick="removeTodo(${todo.id})">❌</button>
      </td>
    `;

    todoList.appendChild(row);
  });
}

function toggle(id) {
  todos = todos.map(todo =>
    todo.id === id ? { ...todo, done: !todo.done } : todo
  );
  render();
}

function removeTodo(id) {
  todos = todos.filter(todo => todo.id !== id);
  render();
}

deleteAll.addEventListener("click", () => {
  todos = [];
  render();
});

filterStatus.addEventListener("change", render);
