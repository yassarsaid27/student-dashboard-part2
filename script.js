// Student Dashboard - Part 2
// كل حاجة بتتحفظ في localStorage، والمفاتيح كلها بتبدأ بـ student-dashboard:

var PREFIX = "student-dashboard:";
var THEME_KEY = PREFIX + "theme";
var NAME_KEY = PREFIX + "name";
var TASKS_KEY = PREFIX + "tasks";

// بدل ما أكتب try/catch كل مرة
function load(key, fallback) {
  try {
    var raw = localStorage.getItem(key);
    if (raw === null) {
      return fallback;
    }
    return JSON.parse(raw);
  } catch (err) {
    console.log("could not read " + key, err);
    return fallback;
  }
}

function save(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (err) {
    console.log("could not save " + key, err);
  }
}

var greeting = document.getElementById("greeting");
var nameInput = document.getElementById("nameInput");
var saveName = document.getElementById("saveName");
var forgetMe = document.getElementById("forgetMe");
var themeBtn = document.getElementById("themeBtn");
var clock = document.getElementById("clock");
var offline = document.getElementById("offline");
var taskForm = document.getElementById("taskForm");
var taskInput = document.getElementById("taskInput");
var taskList = document.getElementById("taskList");
var empty = document.getElementById("empty");
var filterBtns = document.querySelectorAll("[data-filter]");


// ---------- theme ----------

var theme = localStorage.getItem(THEME_KEY);

if (theme === null) {
  // first visit: use the system setting
  if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
    theme = "dark";
  } else {
    theme = "light";
  }
}

function applyTheme() {
  if (theme === "dark") {
    document.body.classList.add("dark");
    themeBtn.textContent = "Light";
  } else {
    document.body.classList.remove("dark");
    themeBtn.textContent = "Dark";
  }
}

themeBtn.onclick = function () {
  if (theme === "dark") {
    theme = "light";
  } else {
    theme = "dark";
  }
  localStorage.setItem(THEME_KEY, theme);
  applyTheme();
};


// ---------- name ----------

var studentName = localStorage.getItem(NAME_KEY);
if (studentName === null) {
  studentName = "";
}

function showGreeting() {
  if (studentName === "") {
    greeting.textContent = "Welcome! What is your name?";
  } else {
    greeting.textContent = "Welcome back, " + studentName + "!";
  }
}

saveName.onclick = function () {
  var value = nameInput.value.trim();
  if (value === "") {
    return;
  }
  studentName = value;
  localStorage.setItem(NAME_KEY, studentName);
  showGreeting();
};

forgetMe.onclick = function () {
  var ok = confirm("Forget your name?");
  if (!ok) {
    return;
  }
  localStorage.removeItem(NAME_KEY);
  studentName = "";
  nameInput.value = "";
  showGreeting();
};


// ---------- tasks ----------

var tasks = load(TASKS_KEY, []);

if (!Array.isArray(tasks)) {
  tasks = [];
}

taskForm.onsubmit = function (event) {
  event.preventDefault();

  var text = taskInput.value.trim();
  if (text === "") {
    return;
  }

  tasks.push({
    id: Date.now(),
    text: text,
    done: false
  });

  save(TASKS_KEY, tasks);
  taskInput.value = "";
  render();
};


// ---------- drawing the list ----------

function render() {
  taskList.innerHTML = "";

  for (var i = 0; i < tasks.length; i++) {
    taskList.appendChild(makeRow(tasks[i]));
  }

  if (tasks.length === 0) {
    empty.style.display = "block";
  } else {
    empty.style.display = "none";
  }
}

function makeRow(task) {
  var li = document.createElement("li");
  if (task.done) {
    li.className = "done";
  }

  var box = document.createElement("input");
  box.type = "checkbox";
  box.checked = task.done;
  box.onchange = function () {
    task.done = !task.done;
    save(TASKS_KEY, tasks);
    render();
  };

  var label = document.createElement("span");
  // textContent مش innerHTML، عشان لو حد كتب <b> يظهر كنص عادي
  label.textContent = task.text;

  var del = document.createElement("button");
  del.textContent = "Delete";
  del.onclick = function () {
    removeTask(task.id);
  };

  li.appendChild(box);
  li.appendChild(label);
  li.appendChild(del);

  return li;
}

function removeTask(id) {
  var rest = [];
  for (var i = 0; i < tasks.length; i++) {
    if (tasks[i].id !== id) {
      rest.push(tasks[i]);
    }
  }
  tasks = rest;
  save(TASKS_KEY, tasks);
  render();
}


// ---------- start ----------

applyTheme();
showGreeting();
nameInput.value = studentName;
render();
