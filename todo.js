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

function deleteTodo(index) {
  const removed = todos.splice(index, 1);
  console.log("Deleted:", removed[0]);
}

module.exports = {
  addTodo,
  showTodos,
  deleteTodo
};