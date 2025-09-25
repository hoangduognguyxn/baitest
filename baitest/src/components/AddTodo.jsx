import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addTodo } from "../redux/todoSlice";

function AddTodo() {
  const [title, setTitle] = useState("");
  const dispatch = useDispatch();

  const handleAdd = () => {
    if (!title.trim()) return;
    dispatch(addTodo({ title, content: "" }));
    setTitle("");
  };

  return (
    <div style={{ display: "flex", marginBottom: "1rem" }}>
      <input
        type="text"
        placeholder="Add new task"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        style={{ flex: 1, padding: "8px" }}
      />
      <button onClick={handleAdd} style={{ marginLeft: "8px" }}>
        +
      </button>
    </div>
  );
}

export default AddTodo;
