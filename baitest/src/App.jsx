import React from "react";
import AddTodo from "./components/AddTodo";
import TodoList from "./components/TodoList";
import "./App.css"; // thêm dòng này

function App() {
  return (
    <div className="app-container">
      <div className="todo-box">
        <h1>Todo List</h1>
        <AddTodo />
        <TodoList />
      </div>
    </div>
  );
}

export default App;
