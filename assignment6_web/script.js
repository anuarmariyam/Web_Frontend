// Task 0: First Script
console.log("Name: Mariyam");
console.log("Group: IT-Genetics");
alert("Hello, JavaScript World!");

// Task 1: Variables & Operators
let myName = "Mariyam"; // avoid window.name
let age = 20;
let isStudent = true;

console.log(`Name: ${myName}, Age: ${age}, Student: ${isStudent}`);
console.log(`Sum: ${5 + 3}, Product: ${5 * 3}`);
console.log("My name is " + myName + " and I am learning JavaScript!");

// Task 2: Changing Content
const changeBtn = document.getElementById('changeBtn');
const changeText = document.getElementById('changeText');
changeBtn.addEventListener('click', () => {
  changeText.textContent = 'The text has been changed! 🌿';
});

// Task 3: Changing Styles
const colorBox = document.getElementById('colorBox');
const bgBtn = document.getElementById('bgBtn');
const fontBtn = document.getElementById('fontBtn');

const originalBg = getComputedStyle(colorBox).backgroundColor;
const originalFontSize = getComputedStyle(colorBox).fontSize;

bgBtn.addEventListener('click', () => {
  const current = getComputedStyle(colorBox).backgroundColor;
  // toggle
  if (current.includes('160, 240, 197') || current === '#a0f0c5') {
    colorBox.style.backgroundColor = originalBg;
  } else {
    colorBox.style.backgroundColor = '#a0f0c5';
  }
});

fontBtn.addEventListener('click', () => {
  const current = getComputedStyle(colorBox).fontSize;
  colorBox.style.fontSize = current === '20px' ? originalFontSize : '20px';
});

// Task 4: Creating & Removing Elements
const itemList = document.getElementById('itemList');
const addItemBtn = document.getElementById('addItem');
const removeItemBtn = document.getElementById('removeItem');

addItemBtn.addEventListener('click', () => {
  const newItem = document.createElement('li');
  newItem.textContent = `New Item ${itemList.children.length + 1}`;
  itemList.appendChild(newItem);
});

removeItemBtn.addEventListener('click', () => {
  const last = itemList.lastElementChild;
  if (last) itemList.removeChild(last);
});

// Task 5: Mouse Events (hover)
const hoverBox = document.getElementById('hoverBox');
const hoverOriginal = getComputedStyle(hoverBox).backgroundColor;

hoverBox.addEventListener('mouseover', () => {
  hoverBox.style.backgroundColor = '#9ef7d1';
});
hoverBox.addEventListener('mouseout', () => {
  hoverBox.style.backgroundColor = hoverOriginal;
});

// Task 6: Keyboard Events
const liveInput = document.getElementById('liveInput');
const displayText = document.getElementById('displayText');

liveInput.addEventListener('keyup', () => {
  displayText.textContent = liveInput.value || 'Your text will appear here 👇';
});

// Task 7: Form Validation
const form = document.getElementById('signupForm');
const nameInput = document.getElementById('nameInput');
const emailInput = document.getElementById('emailInput');
const passwordInput = document.getElementById('passwordInput');

const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const passwordError = document.getElementById('passwordError');
const formSuccess = document.getElementById('formSuccess');

function clearErrors() {
  nameError.textContent = '';
  emailError.textContent = '';
  passwordError.textContent = '';
  formSuccess.textContent = '';
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  clearErrors();

  let valid = true;
  if (!nameInput.value.trim()) {
    nameError.textContent = 'Please enter your name.';
    valid = false;
  }
  if (!emailInput.value.trim()) {
    emailError.textContent = 'Please enter your email.';
    valid = false;
  } else {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(emailInput.value.trim())) {
      emailError.textContent = 'Please enter a valid email address.';
      valid = false;
    }
  }
  if (!passwordInput.value.trim()) {
    passwordError.textContent = 'Please enter a password.';
    valid = false;
  } else if (passwordInput.value.length < 6) {
    passwordError.textContent = 'Password must be at least 6 characters.';
    valid = false;
  }

  if (valid) {
    formSuccess.textContent = 'Form submitted successfully!';
    alert('Form submitted successfully!');
    form.reset();
    setTimeout(() => formSuccess.textContent = '', 3000);
  }
});

// Task 8: To-Do List
const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTask');
const tasksListEl = document.getElementById('taskList');

let tasks = [];
let nextId = 1;

function renderTasks() {
  tasksListEl.innerHTML = '';
  tasks.forEach(task => {
    const li = document.createElement('li');
    li.dataset.id = task.id;
    li.className = 'task-item';

    const span = document.createElement('span');
    span.textContent = task.text;
    span.className = 'task-text';
    span.addEventListener('click', () => {
      li.classList.toggle('completed');
    });

    const delBtn = document.createElement('button');
    delBtn.textContent = 'Delete';
    delBtn.className = 'delete-btn';
    delBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      tasks = tasks.filter(t => t.id !== task.id);
      renderTasks();
    });

    li.appendChild(span);
    li.appendChild(delBtn);
    tasksListEl.appendChild(li);
  });
}

addTaskBtn.addEventListener('click', () => {
  const text = taskInput.value.trim();
  if (!text) return;
  tasks.push({ id: nextId++, text });
  taskInput.value = '';
  taskInput.focus();
  renderTasks();
});

taskInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') addTaskBtn.click();
});
