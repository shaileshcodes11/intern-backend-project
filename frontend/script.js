const BASE_URL = "http://127.0.0.1:8000/api/v1";

// -------------------- AUTH --------------------

// REGISTER
async function register() {
  const username = document.getElementById("r-username").value.trim();
  const email = document.getElementById("r-email").value.trim();
  const password = document.getElementById("r-password").value;
  const password2 = document.getElementById("r-password2").value;

  const alertBox = document.getElementById("register-alert");
  const successBox = document.getElementById("register-success");
  alertBox.innerText = "";
  successBox.innerText = "";

  if (!username || !email || !password || !password2) {
    alertBox.innerText = "All fields are required!";
    return;
  }

  if (password !== password2) {
    alertBox.innerText = "Passwords do not match!";
    return;
  }

  try {
    const res = await fetch(`${BASE_URL}/auth/register/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, email, password }),
    });

    const data = await res.json();

    if (!res.ok) {
      alertBox.innerText = data.detail || "Registration failed!";
      return;
    }

    successBox.innerText = "Registered successfully! Please login.";
    // Auto switch to login form after 1.5s
    setTimeout(() => showLogin(), 1500);
  } catch (err) {
    alertBox.innerText = "Server error!";
  }
}

// LOGIN
async function login() {
  const email = document.getElementById("l-email").value.trim();
  const password = document.getElementById("l-password").value;

  const alertBox = document.getElementById("login-alert");
  const successBox = document.getElementById("login-success");
  alertBox.innerText = "";
  successBox.innerText = "";

  if (!email || !password) {
    alertBox.innerText = "Email and password are required!";
    return;
  }

  try {
    const res = await fetch(`${BASE_URL}/auth/token/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();

    if (!res.ok) {
      alertBox.innerText = data.detail || "Login failed!";
      return;
    }

    // Save JWT in localStorage
    localStorage.setItem("access", data.access);
    successBox.innerText = "Login successful!";
    setTimeout(() => (window.location.href = "dashboard.html"), 1000);
  } catch (err) {
    alertBox.innerText = "Server error!";
  }
}

// Toggle forms
function showLogin() {
  document.getElementById("register-form").style.display = "none";
  document.getElementById("login-form").style.display = "block";
}

function showRegister() {
  document.getElementById("login-form").style.display = "none";
  document.getElementById("register-form").style.display = "block";
}

// -------------------- DASHBOARD --------------------

// Get token
function getToken() {
  return localStorage.getItem("access");
}

// LOGOUT
function logout() {
  localStorage.removeItem("access");
  window.location.href = "index.html";
}

// LOAD TASKS
async function loadTasks() {
  const taskList = document.getElementById("task-list");
  const alertBox = document.getElementById("task-alert");
  const successBox = document.getElementById("task-success");

  taskList.innerHTML = "";
  alertBox.innerText = "";
  successBox.innerText = "";

  const token = getToken();
  if (!token) {
    alertBox.innerText = "You are not logged in!";
    return;
  }

  try {
    const res = await fetch(`${BASE_URL}/tasks/`, {
      method: "GET",
      headers: { Authorization: `Bearer ${token}` },
    });

    if (!res.ok) throw new Error("Failed to load tasks");

    const tasks = await res.json();
    if (tasks.length === 0) {
      taskList.innerHTML = "<li>No tasks yet.</li>";
    } else {
      tasks.forEach((task) => {
        const li = document.createElement("li");
        li.innerHTML = `
          ${task.title}
          <button onclick="deleteTask(${task.id})">Delete</button>
        `;
        taskList.appendChild(li);
      });
    }
  } catch (err) {
    alertBox.innerText = err.message;
  }
}

// ADD TASK
async function addTask() {
  const titleInput = document.getElementById("task-title");
  const title = titleInput.value.trim();
  const alertBox = document.getElementById("task-alert");
  const successBox = document.getElementById("task-success");
  alertBox.innerText = "";
  successBox.innerText = "";

  if (!title) {
    alertBox.innerText = "Task title cannot be empty";
    return;
  }

  const token = getToken();
  if (!token) {
    alertBox.innerText = "You are not logged in!";
    return;
  }

  try {
    const res = await fetch(`${BASE_URL}/tasks/`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ title }),
    });

    if (!res.ok) throw new Error("Failed to add task");

    successBox.innerText = "Task added successfully!";
    titleInput.value = "";
    loadTasks();
  } catch (err) {
    alertBox.innerText = err.message;
  }
}

// DELETE TASK
async function deleteTask(id) {
  const alertBox = document.getElementById("task-alert");
  const successBox = document.getElementById("task-success");
  alertBox.innerText = "";
  successBox.innerText = "";

  const token = getToken();
  if (!token) {
    alertBox.innerText = "You are not logged in!";
    return;
  }

  try {
    const res = await fetch(`${BASE_URL}/tasks/${id}/`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });

    if (!res.ok) throw new Error("Failed to delete task");

    successBox.innerText = "Task deleted successfully!";
    loadTasks();
  } catch (err) {
    alertBox.innerText = err.message;
  }
}

// INIT
window.onload = function () {
  if (window.location.pathname.includes("dashboard.html")) {
    loadTasks();
  }
};
