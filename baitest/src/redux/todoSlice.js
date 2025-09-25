import { createSlice } from "@reduxjs/toolkit";

const STORAGE_KEY = "todos_v1";

const loadTodos = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

const saveTodos = (todos) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
};

const genId = () => `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

// 5 task mẫu
const sampleTodos = [
  {
    id: genId(),
    title: "This is an example of task #1",
    content: "",
    status: "done",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: genId(),
    title: "This is an example of task #2",
    content: "",
    status: "pending",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: genId(),
    title: "This is an example of task #3",
    content: "",
    status: "done",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: genId(),
    title: "This is an example of task #4",
    content: "",
    status: "pending",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: genId(),
    title: "This is an example of task #5",
    content: "",
    status: "pending",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

// Nếu localStorage trống thì lưu sẵn 5 task mẫu
if (!localStorage.getItem(STORAGE_KEY)) {
  saveTodos(sampleTodos);
}

const todoSlice = createSlice({
  name: "todos",
  initialState: loadTodos(),
  reducers: {
    addTodo: {
      reducer(state, action) {
        state.push(action.payload);
        saveTodos(state);
      },
      prepare({ title, content }) {
        const now = new Date().toISOString();
        return {
          payload: {
            id: genId(),
            title,
            content,
            status: "pending", // or "done"
            createdAt: now,
            updatedAt: now,
          },
        };
      },
    },
    toggleStatus(state, action) {
      const todo = state.find((t) => t.id === action.payload);
      if (todo) {
        todo.status = todo.status === "done" ? "pending" : "done";
        todo.updatedAt = new Date().toISOString();
        saveTodos(state);
      }
    },
    deleteTodo(state, action) {
      const idx = state.findIndex((t) => t.id === action.payload);
      if (idx > -1) {
        state.splice(idx, 1);
        saveTodos(state);
      }
    },
    updateTodo(state, action) {
      const { id, title, content } = action.payload;
      const todo = state.find((t) => t.id === id);
      if (todo) {
        todo.title = title;
        todo.content = content;
        todo.updatedAt = new Date().toISOString();
        saveTodos(state);
      }
    },
  },
});

export const { addTodo, toggleStatus, deleteTodo, updateTodo } =
  todoSlice.actions;
export default todoSlice.reducer;
