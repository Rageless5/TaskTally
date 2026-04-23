const input      = document.getElementById('task-input');
const taskList   = document.getElementById('task-list');
const emptyState = document.getElementById('empty-state');
const taskCount  = document.getElementById('task-count');

const addTaskButton = document.getElementById("add-task-button")
const closeCreateTask = document.getElementById("close-create-task")
const taskImportanceSlider = document.getElementById("task-importance-slider")

// Events
addTaskButton.addEventListener('click', () => openPanel("create-task-panel"));
closeCreateTask.addEventListener('click', () => closePanel("create-task-panel"))
taskImportanceSlider.addEventListener("input", (event) => updateSliderOutput(event))
// End Events

initialize()

function initialize() {
    // Hide all panels
    document.getElementById("detail-panel").style.display = "none";
    document.getElementById("create-task-panel").style.display = "none";
}

function openPanel(panelID) {
    document.getElementById(panelID).style.display = "block";
}

function closePanel(panelID) {
    document.getElementById(panelID).style.display = "none";
}

function updateSliderOutput(event) {
    const newValue = event.target.value;
    const label = document.getElementById("task-importance-slider-label");

    if (newValue == 1) {
        label.innerHTML = 'Importance | <b>Would Be Nice To Get Done</b>'
        taskImportanceSlider.style.setProperty('--thumb-bg', '#84cc16');
    } else if (newValue == 2) {
        label.innerHTML = "Importance | <b>Should Get Done</b>";
        taskImportanceSlider.style.setProperty('--thumb-bg', '#f97316');
    } else {
        label.innerHTML = "Importance | <b>Need To Get Done</b>";
        taskImportanceSlider.style.setProperty('--thumb-bg', '#ef4444');
    }
}

