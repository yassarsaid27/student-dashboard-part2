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


// الفيتشرز بتتضاف واحدة واحدة، كل واحدة على برانش لوحدها
