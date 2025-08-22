import React from "react";

function TaskItem({ task, toggleTask, deleteTask }) {
  return (
    <div style={{ margin: "5px 0" }}>
      <span
        style={{
          textDecoration: task.completed ? "line-through" : "none",
          marginRight: "10px",
        }}
      >
        {task.title} ({task.category})
      </span>
      <button onClick={() => toggleTask(task.id)}>
        {task.completed ? "Undo" : "Complete"}
      </button>
      <button onClick={() => deleteTask(task.id)} style={{ marginLeft: "5px" }}>
        ❌
      </button>
    </div>
  );
}

export default TaskItem;
