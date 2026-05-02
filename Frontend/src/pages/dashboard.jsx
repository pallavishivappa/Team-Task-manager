import { useEffect, useState } from "react";
import axios from "axios";

function Dashboard() {

  const [projects, setProjects] = useState([]);
  const [tasks, setTasks] = useState([]);

  const [selectedProject, setSelectedProject] = useState("");
  const [title, setTitle] = useState("");
  const [assignedTo, setAssignedTo] = useState("");
  const [dueDate, setDueDate] = useState("");

  // LOAD DATA
  useEffect(() => {

    axios.get("http://localhost:5001/api/projects")
      .then(res => setProjects(res.data));

    axios.get("http://localhost:5001/api/tasks")
      .then(res => setTasks(res.data));

  }, []);

  // ADD TASK
  const addTask = async () => {

    if (!selectedProject || !title) {
      alert("Select project and enter task");
      return;
    }

    await axios.post("http://localhost:5001/api/tasks", {
      title,
      projectId: selectedProject,
      assignedTo,
      status: "Pending",
      dueDate
    });

    window.location.reload();
  };

  // UPDATE STATUS
  const updateStatus = async (id, status) => {
    await axios.put(`http://localhost:5001/api/tasks/${id}`, { status });
    window.location.reload();
  };

  return (
    <div style={{ padding: 20 }}>

      <h2>Project & Team Task Manager</h2>

      {/* PROJECT SELECT */}
      <h3>Select Project</h3>

<select
  value={selectedProject}
  onChange={(e) => setSelectedProject(e.target.value)}
>
  <option value="">-- Choose Project --</option>
  

<option value="ai">AI Project</option>
<option value="web">Web App Project</option>
<option value="task">Task Manager Project</option>
<option value="final">Final Year Project</option>
<option value="intern">Internship Project</option>

  {projects.map((p) => (
    <option key={p._id} value={p._id}>
      {p.name}
    </option>
  ))}
</select>
{!selectedProject && (
  <p style={{ color: "gray" }}>
    Please select a project to view or add tasks
  </p>
)}

      <br /><br />

      {/* TASK INPUTS */}
      <select value={title} onChange={(e) => setTitle(e.target.value)}>
  <option value="">Select Task Title</option>

  <option value="Login Page UI">Login Page UI</option>
  <option value="API Integration">API Integration</option>
  <option value="Database Setup">Database Setup</option>
  <option value="Frontend Design">Frontend Design</option>
  <option value="Testing">Testing</option>
</select>

      <select onChange={(e) => setAssignedTo(e.target.value)}>
        <option value="">Assign To</option>
        <option value="user1@gmail.com">user1@gmail.com</option>
        <option value="user2@gmail.com">user2@gmail.com</option>
      </select>

      <input
        type="date"
        onChange={(e) => setDueDate(e.target.value)}
      />

      <button onClick={addTask}>
        Add Task
      </button>

      <hr />

      {/* DASHBOARD TASKS */}
      {tasks
        .filter(t => t.projectId === selectedProject)
        .map(task => {

          const isOverdue =
            new Date(task.dueDate) < new Date() &&
            task.status !== "Completed";

          return (


            <div key={task._id} style={{ border: "1px solid black", margin: 10, padding: 10 }}>

              <h3>{task.title}</h3>
              <p>Assigned: {task.assignedTo}</p>

              <p>Status: {task.status}</p>

              <select
                value={task.status}
                onChange={(e) => updateStatus(task._id, e.target.value)}
              >
                <option>Pending</option>
                <option>In Progress</option>
                <option>Completed</option>
              </select>
              {selectedProject && (
  <div>
    <h3>Add Task</h3>

    <select value={title} onChange={(e) => setTitle(e.target.value)}>
      <option value="">Select Task Title</option>
      <option value="Login Page UI">Login Page UI</option>
      <option value="API Integration">API Integration</option>
    </select>

    <select onChange={(e) => setAssignedTo(e.target.value)}>
      <option value="">Assign To</option>
      <option value="user1@gmail.com">user1@gmail.com</option>
      <option value="user2@gmail.com">user2@gmail.com</option>
    </select>

    <input type="date" onChange={(e) => setDueDate(e.target.value)} />

    <button onClick={addTask}>Add Task</button>
  </div>
)}

{selectedProject && tasks
  .filter(t => t.projectId === selectedProject)
  .map(task => (
    <div key={task._id}>
      <h3>{task.title}</h3>
      <p>{task.assignedTo}</p>
      <p>Status: {task.status}</p>

      {new Date(task.dueDate) < new Date() &&
        task.status !== "Completed" && (
          <p style={{ color: "red" }}>⚠ Overdue</p>
      )}
    </div>
))}

              {isOverdue && (
                <p style={{ color: "red" }}>
                  ⚠ Overdue
                </p>
              )}

            </div>
          );
        })}

    </div>
  );
}

export default Dashboard;
