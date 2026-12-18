
const STORAGE_KEY = "js_practice_submissions";
let submissions = loadSubmissions();

function loadSubmissions() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveSubmissions() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(submissions));
  } catch {
  }
}

function ensureTable() {
  let table = document.getElementById("submissionsTable");
  if (table) return table;

  table = document.createElement("table");
  table.id = "submissionsTable";
  table.style.borderCollapse = "collapse";
  table.style.marginTop = "20px";
  table.style.width = "100%";

  const thead = document.createElement("thead");
  const headerRow = document.createElement("tr");
  const headers = ["Name", "Age", "Gender", "Branch", "Courses"];

  headers.forEach((label) => {
    const th = document.createElement("th");
    th.textContent = label;
    th.style.border = "1px solid #ccc";
    th.style.padding = "8px";
    th.style.textAlign = "left";
    headerRow.appendChild(th);
  });

  thead.appendChild(headerRow);
  table.appendChild(thead);

  const tbody = document.createElement("tbody");
  table.appendChild(tbody);

  document.body.appendChild(table);
  return table;
}

function renderTable() {
  const table = ensureTable();
  const tbody = table.querySelector("tbody");
  tbody.innerHTML = "";

  submissions.forEach((entry) => {
    const tr = document.createElement("tr");
    const values = [
      entry.name,
      entry.age,
      entry.gender,
      entry.branch,
      entry.courses.join(", "),
    ];

    values.forEach((val) => {
      const td = document.createElement("td");
      td.textContent = val;
      td.style.border = "1px solid #ccc";
      td.style.padding = "8px";
      tr.appendChild(td);
    });

    tbody.appendChild(tr);
  });
}

function form(event) {
  event.preventDefault();

  const formEl = event.currentTarget || event.target;
  const name = document.getElementById("name")?.value.trim() ?? "";
  const age = document.getElementById("age")?.value.trim() ?? "";
  const gender =
    document.querySelector('input[name="gender"]:checked')?.value ?? "";
  const branch = document.getElementById("branch")?.value ?? "";

  const courses = Array.from(
    document.querySelectorAll("input[name='cources']:checked")
  ).map((el) => el.value);

  const entry = { name, age, gender, branch, courses };
  submissions.push(entry);
  saveSubmissions();
  renderTable();

  console.log(entry);

  if (formEl && typeof formEl.reset === "function") {
    formEl.reset();
  }
}

document.addEventListener("DOMContentLoaded", () => {
  if (submissions.length > 0) {
    renderTable();
  }

  const formEl = document.querySelector("form");
  if (formEl && !formEl.hasAttribute("onsubmit")) {
    formEl.addEventListener("submit", form);
  }
});