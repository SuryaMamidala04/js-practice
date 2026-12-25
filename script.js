const TASKS = [
  { id: "01", title: "Number Incrementer", path: "./01-number-incrementer/index.html" },
  { id: "02", title: "Color Picker", path: "./02-color-picker/index.html" },
  { id: "03", title: "Traffic Lights", path: "./03-traffic-lights/index.html" },
  { id: "04", title: "Random Quote Generator", path: "./04-random-quote-generator/index.html" },
  { id: "05", title: "Random Roll Picker", path: "./05-random-roll-picker/index.html" },
  { id: "06", title: "FAQ Accordion", path: "./06-faq-accordion/index.html" },
  { id: "07", title: "Image Carousel", path: "./07-image-carousel/index.html" },
  { id: "08", title: "Password Checker", path: "./08-password-checker/index.html" },
  { id: "09", title: "Todo List", path: "./09-todo-list/index.html" },
  { id: "10", title: "Student Form", path: "./10-student-form/index.html" },
  { id: "11", title: "Debounced Search", path: "./11-debounced-search/index.html" }
];

const taskListEl = document.getElementById("task-list");
const viewer = document.getElementById("viewer");
const activeTitle = document.getElementById("active-title");
const activePath = document.getElementById("active-path");
const openTab = document.getElementById("open-tab");
const sidebar = document.getElementById("sidebar");
const backdrop = document.getElementById("backdrop");
const openMenu = document.getElementById("open-menu");
const closeMenu = document.getElementById("close-menu");

let currentId = TASKS[TASKS.length - 1].id;

function setDrawer(open) {
  sidebar.classList.toggle("is-open", open);
  backdrop.hidden = !open;
}

function updateActiveButtons() {
  taskListEl.querySelectorAll(".task-item").forEach((btn) => {
    const isActive = btn.dataset.id === currentId;
    btn.classList.toggle("is-active", isActive);
    if (isActive) {
      btn.setAttribute("aria-current", "true");
    } else {
      btn.removeAttribute("aria-current");
    }
  });
}

function selectTask(task, { reloadFrame = true } = {}) {
  currentId = task.id;
  activeTitle.textContent = `${task.id} — ${task.title}`;
  activePath.textContent = task.path;
  openTab.href = task.path;
  updateActiveButtons();
  setDrawer(false);

  if (reloadFrame) {
    viewer.src = task.path;
  }
}

function buildTaskList() {
  const fragment = document.createDocumentFragment();

  TASKS.forEach((task) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "task-item";
    btn.dataset.id = task.id;

    const numSpan = document.createElement("span");
    numSpan.className = "task-num";
    numSpan.textContent = task.id;

    const titleSpan = document.createElement("span");
    titleSpan.textContent = task.title;

    btn.append(numSpan, titleSpan);
    fragment.appendChild(btn);
  });

  taskListEl.replaceChildren(fragment);
}

taskListEl.addEventListener("click", (event) => {
  const btn = event.target.closest(".task-item");
  if (!btn) return;
  const task = TASKS.find((item) => item.id === btn.dataset.id);
  if (task) selectTask(task);
});

openMenu.addEventListener("click", () => setDrawer(true));
closeMenu.addEventListener("click", () => setDrawer(false));
backdrop.addEventListener("click", () => setDrawer(false));

buildTaskList();
selectTask(TASKS[TASKS.length - 1]);