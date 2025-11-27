const input = document.getElementById("task_input")
const button = document.getElementById("add_btn")
const ul = document.getElementById("task_list")

let tasks = JSON.parse(localStorage.getItem("tasks")) || []
