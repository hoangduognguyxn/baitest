import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { toggleStatus, deleteTodo } from "../redux/todoSlice";

function TodoList() {
  const todos = useSelector((state) => state.todos);
  const dispatch = useDispatch();

  const remaining = todos.filter((t) => t.status === "pending").length;

  const handleDelete = (id) => {
    if (window.confirm("Bạn có chắc chắn muốn xoá?")) {
      dispatch(deleteTodo(id));
    }
  };

  return (
    <div>
      {todos.map((todo) => (
        <div
          key={todo.id}
          style={{
            display: "flex",
            alignItems: "center",
            marginBottom: "8px",
            border: "1px solid #ddd",
            borderRadius: "8px",
            padding: "8px",
          }}
        >
          <input
            type="checkbox"
            checked={todo.status === "done"}
            onChange={() => dispatch(toggleStatus(todo.id))}
          />
          <span
            style={{
              marginLeft: "8px",
              textDecoration: todo.status === "done" ? "line-through" : "none",
              flex: 1,
            }}
          >
            {todo.title}
          </span>
          <button onClick={() => handleDelete(todo.id)}>x</button>
        </div>
      ))}

      <p>
        <i>Your remaining todos: {remaining}</i>
      </p>
      <blockquote style={{ fontSize: "0.9em", color: "#777" }}>
        "Doing what you love is the cornerstone of having abundance in your
        life." – Wayne Dyer
      </blockquote>
    </div>
  );
}

export default TodoList;
