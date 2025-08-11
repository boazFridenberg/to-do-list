const form = document.getElementById('task-form');
const input = document.getElementById('task-input');
const taskList = document.getElementById('task-list');
const clearBtn = document.getElementById('clear-btn');

document.addEventListener('DOMContentLoaded', loadTasksFromStorage);

function showToast(message) {
  Toastify({
    text: message,
    duration: 3000,
    gravity: "top",
    position: "center",
    backgroundColor: "#4CAF50",
    stopOnFocus: true,
  }).showToast();
}

function loadTasksFromStorage() {
  const savedTasks = JSON.parse(localStorage.getItem('tasks')) || [];
  savedTasks.forEach(task => addTaskToDOM(task.text, task.completed));
}

form.addEventListener('submit', function(e) {
  e.preventDefault();
  const taskText = input.value.trim();
  if (taskText !== '') {
    addTaskToDOM(taskText, false);
    saveTask(taskText, false);
    input.value = '';
    showToast("The task was added successfully!");
  }
});

function addTaskToDOM(text, completed = false) {
  const taskList = document.getElementById('task-list');
  const li = document.createElement('li');

  const taskWrapper = document.createElement('div');
  taskWrapper.classList.add('task-wrapper');

  const taskText = document.createElement('span');
  taskText.textContent = text;

  if (completed) {
    taskText.classList.add('completed');
  }

  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = '🗑️';
  deleteBtn.classList.add('delete-btn');
  deleteBtn.addEventListener('click', () => {
    li.remove();
    removeTask(text);
    showToast("The task was deleted.", "#f44336");
  });

  const editBtn = document.createElement('button');
  editBtn.textContent = '✏️';
  editBtn.classList.add('edit-btn');
  editBtn.addEventListener('click', () => {
    Array.from(taskList.children).forEach(item => {
      if (item !== li) {
        item.classList.add('blurred');
      }
    });

    const input = document.createElement('input');
    input.type = 'text';
    input.value = text;

    const saveBtn = document.createElement('button');
    saveBtn.textContent = '💾';
    saveBtn.classList.add('edit-btn');

    saveBtn.addEventListener('click', () => {
      const newText = input.value.trim();
      if (newText !== '') {
        taskText.textContent = newText;
        updateTask(text, newText);
        showToast("The task was edited.", "#2196F3");
        text = newText;

        taskWrapper.innerHTML = '';
        taskWrapper.appendChild(taskText);
        taskWrapper.appendChild(buttonContainer);

        Array.from(taskList.children).forEach(item => {
          item.classList.remove('blurred');
        });
      }
    });

    taskWrapper.innerHTML = '';
    taskWrapper.appendChild(input);
    taskWrapper.appendChild(saveBtn);
  });

  const buttonContainer = document.createElement('div');
  buttonContainer.classList.add('button-container');
  buttonContainer.appendChild(editBtn);
  buttonContainer.appendChild(deleteBtn);

  taskWrapper.appendChild(taskText);
  taskWrapper.appendChild(buttonContainer);
  li.appendChild(taskWrapper);
  taskList.appendChild(li);
}


function saveTask(text, completed) {
  let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
  tasks = tasks.filter(task => task.text !== text);
  tasks.push({ text, completed });
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

function removeTask(text) {
  let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

function toggleTaskStatus(text) {
  const tasks = JSON.parse(localStorage.getItem('tasks')) || [];
  const updated = tasks.map(task => {
    if (task.text === text) task.completed = !task.completed;
    return task;
  });
  localStorage.setItem('tasks', JSON.stringify(updated));
}

function updateTask(oldText, newText) {
  let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
  tasks = tasks.map(task => {
    if (task.text === oldText) {
      return { ...task, text: newText };
    }
    return task;
  });
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

clearBtn.addEventListener('click', () => {
  taskList.innerHTML = '';
  localStorage.removeItem('tasks');
  showToast("All tasks were cleared.");
});

