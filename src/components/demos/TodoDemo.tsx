import { useState } from "react";

function TodoDemo() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState<string[]>([]);

  const addTodo = () => {
    if (task.trim() === "") return;
    setTodos([...todos, task.trim()]);
    setTask("");
  };

  const deleteTodo = (index: number) => {
    setTodos(todos.filter((_, i) => i !== index));
  };

  return (
    <div style={{ padding: "16px" }}>
      <h3>Todo Demo</h3>

      <div style={{ display: "flex", gap: "8px", marginBottom: "12px" }}>
        <input
          type="text"
          value={task}
          placeholder="Enter a task"
          onChange={(e) => setTask(e.target.value)}
          style={{ padding: "6px", flexGrow: 1 }}
        />
        <button onClick={addTodo}>Add</button>
      </div>

      <ul style={{ paddingLeft: "20px" }}>
        {todos.map((t, idx) => (
          <li key={idx} style={{ marginBottom: "6px" }}>
            {t}
            <button
              onClick={() => deleteTodo(idx)}
              style={{ marginLeft: "10px" }}
            >
              ❌
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoDemo;
