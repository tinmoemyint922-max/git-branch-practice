let todos = [];

function addTodo(task) {
  todos.push(task);
  console.log("Added:", task);
}

function showTodos() {
  console.log("\n=== Todo List ===");
  todos.forEach((t, i) => {
    console.log(`${i + 1}. ${t}`);
  });
}

module.exports = {
  addTodo,
  showTodos
};