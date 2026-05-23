const taskForm = document.querySelector("#taskForm");
const subjectInput = document.querySelector("#subjectInput");
const taskInput = document.querySelector("#taskInput");
const timeInput = document.querySelector("#timeInput");
const taskList = document.querySelector("#taskList");
const emptyMessage = document.querySelector("#emptyMessage");
const clearDoneBtn = document.querySelector("#clearDoneBtn");
const totalCount = document.querySelector("#totalCount");
const doneCount = document.querySelector("#doneCount");
const progressCount = document.querySelector("#progressCount");
const todayDay = document.querySelector("#todayDay");
const todayDate = document.querySelector("#todayDate");

const STORAGE_KEY = "simple-study-planner";
let tasks = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function setToday() {
  const today = new Date();
  todayDay.textContent = today.toLocaleDateString("ko-KR", { weekday: "long" });
  todayDate.textContent = today.toLocaleDateString("ko-KR", {
    month: "long",
    day: "numeric"
  });
}

function updateSummary() {
  const total = tasks.length;
  const done = tasks.filter((task) => task.done).length;
  const progress = total === 0 ? 0 : Math.round((done / total) * 100);

  totalCount.textContent = total;
  doneCount.textContent = done;
  progressCount.textContent = `${progress}%`;
}

function renderTasks() {
  taskList.innerHTML = "";
  emptyMessage.classList.toggle("hidden", tasks.length > 0);

  tasks
    .sort((a, b) => a.time.localeCompare(b.time))
    .forEach((task) => {
      const item = document.createElement("li");
      item.className = `task-item${task.done ? " done" : ""}`;

      const checkButton = document.createElement("button");
      checkButton.className = "check-btn";
      checkButton.type = "button";
      checkButton.textContent = task.done ? "✓" : "";
      checkButton.setAttribute("aria-label", "완료 상태 변경");
      checkButton.addEventListener("click", () => toggleTask(task.id));

      const content = document.createElement("div");
      content.className = "task-content";

      const meta = document.createElement("div");
      meta.className = "task-meta";

      const subject = document.createElement("span");
      subject.className = "badge subject";
      subject.textContent = task.subject;

      const time = document.createElement("span");
      time.className = "badge time";
      time.textContent = task.time;

      const text = document.createElement("p");
      text.className = "task-text";
      text.textContent = task.text;

      const deleteButton = document.createElement("button");
      deleteButton.className = "delete-btn";
      deleteButton.type = "button";
      deleteButton.textContent = "삭제";
      deleteButton.addEventListener("click", () => deleteTask(task.id));

      meta.append(subject, time);
      content.append(meta, text);
      item.append(checkButton, content, deleteButton);
      taskList.append(item);
    });

  updateSummary();
}

function addTask(event) {
  event.preventDefault();

  const newTask = {
    id: crypto.randomUUID(),
    subject: subjectInput.value.trim(),
    text: taskInput.value.trim(),
    time: timeInput.value,
    done: false
  };

  tasks.push(newTask);
  saveTasks();
  renderTasks();
  taskForm.reset();
  subjectInput.focus();
}

function toggleTask(id) {
  tasks = tasks.map((task) =>
    task.id === id ? { ...task, done: !task.done } : task
  );
  saveTasks();
  renderTasks();
}

function deleteTask(id) {
  tasks = tasks.filter((task) => task.id !== id);
  saveTasks();
  renderTasks();
}

function clearDoneTasks() {
  tasks = tasks.filter((task) => !task.done);
  saveTasks();
  renderTasks();
}

taskForm.addEventListener("submit", addTask);
clearDoneBtn.addEventListener("click", clearDoneTasks);

setToday();
renderTasks();
