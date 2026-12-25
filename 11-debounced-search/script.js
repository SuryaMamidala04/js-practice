const ITEMS = [
    { id: 1, title: "Closures & Lexical Scope", category: "js" },
    { id: 2, title: "Event Delegation & Bubbling", category: "dom" },
    { id: 3, title: "Promises & async/await", category: "js" },
    { id: 4, title: "AbortController Cancellation", category: "js" },
    { id: 5, title: "classList & Dataset API", category: "dom" },
    { id: 6, title: "localStorage Schema Versioning", category: "dom" },
    { id: 7, title: "REST Pagination & Filtering", category: "backend" },
    { id: 8, title: "JWT Refresh Token Flow", category: "backend" },
    { id: 9, title: "Debouncing vs Throttling", category: "js" },
    { id: 10, title: "Spring Boot Actuator Health", category: "backend" },
];

const searchInput = document.getElementById("search-input");
const clearBtn = document.getElementById("clear-btn");
const categoryBar = document.getElementById("category-bar");
const resultsList = document.getElementById("results-list");
const statusText = document.getElementById("status-text");
const countText = document.getElementById("count-text");

let activeCategory = "all";
let selectedId = null;
let debounceTimer = null;

function debounce(fn, delayMs = 250) {
    return (...args) => {
        clearTimeout(debounceTimer);
        debounceTimer = setTimeout(() => fn(...args), delayMs);
    };
}

function getFilteredItems(query) {
    const normalized = query.trim().toLowerCase();

    return ITEMS.filter((item) => {
        const matchesCategory =
            activeCategory === "all" || item.category === activeCategory;
        const matchesQuery =
            !normalized || item.title.toLowerCase().includes(normalized);
        return matchesCategory && matchesQuery;
    });
}

function renderList(query = "") {
    const matches = getFilteredItems(query);
    countText.textContent = `${matches.length} ${matches.length === 1 ? "result" : "results"}`;

    if (matches.length === 0) {
        resultsList.innerHTML = `<li class="empty-state">No matching items for "${query.trim()}".</li>`;
        return;
    }

    resultsList.innerHTML = matches
        .map((item) => {
            const selectedClass = item.id === selectedId ? "is-selected" : "";
            return `
                <li class="result-item ${selectedClass}" data-id="${item.id}">
                    <span>${item.title}</span>
                    <span class="badge">${item.category}</span>
                </li>
            `;
        })
        .join("");
}

const debouncedSearch = debounce((value) => {
    statusText.textContent = value.trim()
        ? `Filtered for "${value.trim()}"`
        : "Showing all items";
    renderList(value);
}, 250);

searchInput.addEventListener("input", (event) => {
    statusText.textContent = "Typing...";
    debouncedSearch(event.target.value);
});

clearBtn.addEventListener("click", () => {
    clearTimeout(debounceTimer);
    searchInput.value = "";
    selectedId = null;
    statusText.textContent = "Showing all items";
    renderList("");
    searchInput.focus();
});

// Event delegation for category chips
categoryBar.addEventListener("click", (event) => {
    const chip = event.target.closest(".chip");
    if (!chip) return;

    activeCategory = chip.dataset.category;
    categoryBar.querySelectorAll(".chip").forEach((btn) => {
        btn.classList.toggle("is-active", btn === chip);
    });
    renderList(searchInput.value);
});

// Event delegation for result rows
resultsList.addEventListener("click", (event) => {
    const row = event.target.closest(".result-item");
    if (!row) return;

    selectedId = Number(row.dataset.id);
    renderList(searchInput.value);
});

renderList("");