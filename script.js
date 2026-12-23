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


// ---------- start ----------

applyTheme();
showGreeting();
nameInput.value = studentName;
