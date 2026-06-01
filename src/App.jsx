import React, { useState } from "react";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  const [search, setSearch] = useState("");

  const addTask = () => {
    if (!task.trim()) return;
    setTasks([...tasks, { id: Date.now(), title: task }]);
    setTask("");
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  const filtered = tasks.filter((t) =>
    t.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <style>{`
        body{margin:0;font-family:Arial;background:#4facfe}
        .box{width:350px;margin:50px auto;background:#fff;padding:20px;border-radius:10px}
        input,button{width:100%;padding:10px;margin:5px 0}
        button{background:#2196f3;color:#fff;border:none}
        .task{display:flex;justify-content:space-between;background:#eee;padding:8px;margin-top:5px}
        .del{width:auto;background:red;color:#fff;padding:5px 10px}
        h1{text-align:center}
      `}</style>

      <div className="box">
        <h1>Todo List</h1>

        <input
          placeholder="Enter Task"
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />

        <button onClick={addTask}>Add</button>

        <input
          placeholder="Search Task"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {filtered.length ? (
          filtered.map((t) => (
            <div className="task" key={t.id}>
              <span>{t.title}</span>
              <button
                className="del"
                onClick={() => deleteTask(t.id)}
              >
                Delete
              </button>
            </div>
          ))
        ) : (
          <p>No Tasks</p>
        )}
      </div>
    </>
  );
}

export default App;