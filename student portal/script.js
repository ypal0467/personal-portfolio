// ---------- DATE ----------
const dateElement = document.getElementById("current-date");

dateElement.textContent = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
});

// ---------- TASK MANAGER ----------
const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const taskPriority = document.getElementById("task-priority");
const taskList = document.getElementById("task-list");

let tasks = [];

try {
    tasks = JSON.parse(localStorage.getItem("studentTasks")) || [];
} catch {
    tasks = [];
}

function saveTasks() {
    localStorage.setItem("studentTasks", JSON.stringify(tasks));
}

function renderTasks() {
    taskList.innerHTML = "";

    if (tasks.length === 0) {
        taskList.innerHTML =
            '<p class="empty-state">No tasks yet. Add your first task!</p>';
    }

    tasks.forEach(task => {
        const item = document.createElement("div");
        item.className = "task-item";

        if (task.completed) {
            item.classList.add("completed");
        }

        const left = document.createElement("div");
        left.className = "task-left";

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;
        checkbox.setAttribute("aria-label", "Complete task");

        checkbox.addEventListener("change", () => {
            task.completed = checkbox.checked;
            saveTasks();
            renderTasks();
        });

        const details = document.createElement("div");
        details.className = "task-details";

        const title = document.createElement("strong");
        title.textContent = task.text;

        const priority = document.createElement("small");
        priority.textContent = task.priority;
        priority.className =
            "priority " + task.priority.toLowerCase();

        details.append(title, priority);
        left.append(checkbox, details);

        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-btn";
        deleteButton.textContent = "Delete";
        deleteButton.setAttribute("aria-label", "Delete task");

        deleteButton.addEventListener("click", () => {
            tasks = tasks.filter(item => item.id !== task.id);
            saveTasks();
            renderTasks();
        });

        item.append(left, deleteButton);
        taskList.appendChild(item);
    });

    updateStats();
}

taskForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const text = taskInput.value.trim();

    if (!text) return;

    tasks.push({
        id: Date.now(),
        text: text,
        priority: taskPriority.value,
        completed: false
    });

    saveTasks();
    renderTasks();

    taskInput.value = "";
    taskPriority.value = "Normal";
    taskInput.focus();
});

function updateStats() {
    const total = tasks.length;
    const completed = tasks.filter(task => task.completed).length;
    const pending = total - completed;
    const percentage = total === 0
        ? 0
        : Math.round((completed / total) * 100);

    document.getElementById("total-tasks").textContent = total;
    document.getElementById("completed-tasks").textContent = completed;
    document.getElementById("pending-tasks").textContent = pending;
    document.getElementById("task-count").textContent =
        `${total} Tasks`;

    document.getElementById("progress-percent").textContent =
        `${percentage}%`;

    document.getElementById("progress-bar").style.width =
        `${percentage}%`;

    const message = percentage === 100 && total > 0
        ? "Amazing! You completed all your tasks!"
        : percentage > 0
        ? "Great progress! Keep going."
        : "Start completing tasks to track your progress.";

    document.getElementById("progress-message").textContent = message;
}

// ---------- POMODORO TIMER ----------
const timerDisplay = document.getElementById("timer-display");
const timerStatus = document.getElementById("timer-status");

const startButton = document.getElementById("start-timer");
const pauseButton = document.getElementById("pause-timer");
const resetButton = document.getElementById("reset-timer");

const FOCUS_TIME = 25 * 60;
let timeLeft = FOCUS_TIME;
let timerInterval = null;

function updateTimerDisplay() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;

    timerDisplay.textContent =
        `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

function startTimer() {
    if (timerInterval !== null) return;

    if (timeLeft <= 0) {
        timeLeft = FOCUS_TIME;
    }

    timerStatus.textContent = "Stay focused!";
    startButton.disabled = true;

    timerInterval = setInterval(() => {
        timeLeft--;
        updateTimerDisplay();

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            timerInterval = null;

            timerStatus.textContent = "Session completed!";
            startButton.disabled = false;

            alert("Great work! Your 25-minute focus session is complete.");
        }
    }, 1000);
}

function pauseTimer() {
    clearInterval(timerInterval);
    timerInterval = null;

    startButton.disabled = false;
    timerStatus.textContent = "Timer paused";
}

function resetTimer() {
    clearInterval(timerInterval);
    timerInterval = null;

    timeLeft = FOCUS_TIME;
    startButton.disabled = false;
    timerStatus.textContent = "Ready to focus";

    updateTimerDisplay();
}

startButton.addEventListener("click", startTimer);
pauseButton.addEventListener("click", pauseTimer);
resetButton.addEventListener("click", resetTimer);

// ---------- QUICK NOTES ----------
const notesArea = document.getElementById("notes-area");
const saveStatus = document.getElementById("save-status");

notesArea.value = localStorage.getItem("studentNotes") || "";

notesArea.addEventListener("input", () => {
    localStorage.setItem("studentNotes", notesArea.value);

    saveStatus.textContent = "Saved ✓";
});

// ---------- SIDEBAR NAVIGATION ----------
const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach(link => {
    link.addEventListener("click", () => {
        navLinks.forEach(item => item.classList.remove("active"));
        link.classList.add("active");
    });
});

// ---------- INITIAL LOAD ----------
renderTasks();
updateTimerDisplay();