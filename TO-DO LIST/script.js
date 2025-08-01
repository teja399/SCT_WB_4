const form = document.getElementById('task-form');
const taskList = document.getElementById('task-list');
const summary = document.getElementById('summary');
const themeToggle = document.getElementById('theme-toggle');
let tasks = [];

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const taskText = document.getElementById('task-input').value;
  const category = document.getElementById('category-select').value;
  const deadline = document.getElementById('task-deadline').value;

  const task = {
    id: Date.now(),
    text: taskText,
    category,
    deadline,
    completed: false
  };
  tasks.push(task);
  form.reset();
  renderTasks();
});

function renderTasks(filter = 'all') {
  taskList.innerHTML = '';
  let filtered = tasks;
  if (filter === 'pending') filtered = tasks.filter(t => !t.completed);
  else if (filter === 'completed') filtered = tasks.filter(t => t.completed);

  filtered.forEach(task => {
    const li = document.createElement('li');
    li.className = `task-card${task.completed ? ' completed' : ''}`;
    li.innerHTML = `
      <div class="task-content">
        <div><strong>${task.text}</strong></div>
        <div class="task-meta">${new Date(task.deadline).toLocaleString()}</div>
        <div class="category-badge category-${task.category}">${task.category}</div>
      </div>
      <div class="task-actions">
        <button class="done" onclick="toggleTask(${task.id})">✔</button>
        <button class="edit" onclick="editTask(${task.id})">✏</button>
        <button class="delete" onclick="deleteTask(${task.id})">🗑</button>
      </div>
    `;
    taskList.appendChild(li);
  });

  updateSummary();
}

function toggleTask(id) {
  const task = tasks.find(t => t.id === id);
  task.completed = !task.completed;
  renderTasks();
}

function deleteTask(id) {
  tasks = tasks.filter(t => t.id !== id);
  renderTasks();
}

function editTask(id) {
  const task = tasks.find(t => t.id === id);
  const newText = prompt("Edit task:", task.text);
  if (newText) {
    task.text = newText;
    renderTasks();
  }
}

function filterTasks(type) {
  renderTasks(type);
}

function updateSummary() {
  const total = tasks.length;
  const completed = tasks.filter(t => t.completed).length;
  const pending = total - completed;
  summary.textContent = `Total: ${total} | Pending: ${pending} | Completed: ${completed}`;
}

themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark');
});

// Initial render
renderTasks();
