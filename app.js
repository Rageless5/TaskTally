const input      = document.getElementById('task-input');
const taskList   = document.getElementById('task-list');
const emptyState = document.getElementById('empty-state');
const taskCount  = document.getElementById('task-count');

document.getElementById("add-task-button").addEventListener('click', () => openPanel("create-task-panel"));
document.getElementById("close-create-task").addEventListener('click', () => closePanel("create-task-panel"))

document.getElementById("detail-panel").style.display = "none";
document.getElementById("create-task-panel").style.display = "none";



function addTask() {
    document.getElementById("create-task-panel").style.display = "block";
}

function openPanel(panelID) {
    document.getElementById(panelID).style.display = "block";
}

function closePanel(panelID) {
    document.getElementById(panelID).style.display = "none";
}

