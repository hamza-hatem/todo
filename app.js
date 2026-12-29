// Theme Toggle
const themeBtn = document.getElementById("theme-toggle");
const themeIcon = document.querySelector(".theme-icon");
const html = document.documentElement;
themeBtn.addEventListener("click", (e) => {
  html.classList.toggle("dark");
  if (html.classList.contains("dark")) {
    themeIcon.innerHTML = "dark_mode";
  } else {
    themeIcon.innerHTML = "light_mode";
  }
  localStorage.setItem("theme", html.classList.contains("dark"));
});
const savedTheme = localStorage.getItem("theme");
if (savedTheme === "true") {
  html.classList.toggle("dark");
  themeIcon.innerHTML = "dark_mode";
}

// Submit Form
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

let tasks = [];
const todoForm = document.querySelector(".todo-form");
const taskInput = document.querySelector(".task-input");
const validationMsg = document.querySelector(".validation-msg");
const tasksWrapper = document.querySelector(".tasks-wrapper");
function createTaskElement(task) {
  const taskEl = document.createElement("div");
  taskEl.dataset.id = task.id;
  taskEl.classList.add(
    "flex",
    "items-center",
    "gap-3",
    "bg-surface",
    "dark:bg-surface-dark",
    "border",
    "border-border",
    "dark:border-border-dark",
    "rounded-lg",
    "px-4",
    "py-3",
  );
  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = task.completed;
  checkbox.classList.add(
    "appearance-none",
    "w-5",
    "h-5",
    "rounded",
    "border-2",
    "border-border",
    "dark:border-border-dark",
    "bg-transparent",
    "checked:bg-accent",
    "dark:checked:bg-accent-dark",
    "checked:border-accent",
    "dark:checked:border-accent-dark",
    "cursor-pointer",
    "after:content-['']",
    "after:hidden",
    "checked:after:block",
    "relative",
    "after:absolute",
    "after:left-[6px]",
    "after:top-[2px]",
    "after:w-[5px]",
    "after:h-[10px]",
    "after:border-white",
    "dark:after:border-black",
    "after:border-r-2",
    "after:border-b-2",
    "after:rotate-45",
  );

  taskEl.appendChild(checkbox);
  let taskName = document.createElement("span");
  taskName.textContent = task.text;
  taskName.classList.add(
    "flex-1",
    "text-primary",
    "dark:text-primary-dark",
    "text-sm",
    "task-name",
  );
  taskEl.appendChild(taskName);
  const delBtn = document.createElement("span");
  delBtn.classList.add(
    "material-symbols-outlined",
    "invisible",
    "opacity-0",
    "ml-auto",
    "text-secondary",
    "dark:text-secondary-dark",
    "hover:text-primary",
    "dark:hover:text-primary-dark",
    "cursor-pointer",
    "text-lg",
    "transition-[opacity,visibility]",
    "duration-200",
  );
  delBtn.textContent = "delete";
  taskEl.appendChild(delBtn);
  if (task.completed) {
    delBtn.classList.remove("opacity-0", "invisible");
    taskName.classList.toggle("line-through");
    taskName.classList.toggle("text-[#9A9A9A]");
    taskName.classList.toggle("dark:text-[#707070]");
  }
  return taskEl;
}
todoForm.addEventListener("submit", (e) => {
  e.preventDefault();
  // Check If The Input Is Valid
  if (!taskInput.value.trim()) {
    validationMsg.classList.replace("hidden", "block");
    validationMsg.textContent = "Task cannot be empty.";
    return;
  } else if (tasksWrapper.children.length >= 30) {
    validationMsg.classList.replace("hidden", "block");
    validationMsg.textContent = "Maximum limit of 30 tasks reached.";
    return;
  } else {
    validationMsg.classList.replace("block", "hidden");
    validationMsg.textContent = "";
    const task = {
      id: Date.now(),
      text: taskInput.value.trim(),
      completed: false,
    };
    tasks.push(task);
    saveTasks();
    const taskEl = createTaskElement(task);
    tasksWrapper.appendChild(taskEl);
    taskInput.value = "";
  }
});
tasksWrapper.addEventListener("click", (e) => {
  const taskEl = e.target.closest("[data-id]");
  const id = taskEl.dataset.id;
  const task = tasks.find((t) => t.id === Number(id));
  const taskName = taskEl.querySelector(".task-name");
  const delBtn = taskEl.querySelector(".material-symbols-outlined");
  if (e.target.type === "checkbox") {
    task.completed = !task.completed;
    saveTasks();
    taskName.classList.toggle("line-through");
    taskName.classList.toggle("text-[#9A9A9A]");
    taskName.classList.toggle("dark:text-[#707070]");
    delBtn.classList.toggle("opacity-0");
    delBtn.classList.toggle("invisible");
  } else if (e.target.classList.contains("material-symbols-outlined")) {
    tasks = tasks.filter((t) => t.id !== Number(id));
    taskEl.remove();
    saveTasks();
  } else {
    return;
  }
});
function loadTasks() {
  const storedTasks = localStorage.getItem("tasks");
  if (storedTasks) {
    tasks = JSON.parse(storedTasks);
  }
  tasks.forEach((task) => {
    const taskEl = createTaskElement(task);
    tasksWrapper.appendChild(taskEl);
  });
}
loadTasks();
