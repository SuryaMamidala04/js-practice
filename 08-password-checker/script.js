const passwordInput = document.getElementById("password");
const toggleBtn = document.getElementById("toggleBtn");
const strengthText = document.getElementById("strengthText");

const rules = {
  length: document.getElementById("rule-length"),
  upper: document.getElementById("rule-upper"),
  lower: document.getElementById("rule-lower"),
  number: document.getElementById("rule-number"),
  special: document.getElementById("rule-special"),
};

function checkPassword(value) {
  const checks = {
    length: value.length >= 8,
    upper: /[A-Z]/.test(value),
    lower: /[a-z]/.test(value),
    number: /\d/.test(value),
    special: /[^A-Za-z0-9]/.test(value),
  };

  let score = 0;
  for (const [key, passed] of Object.entries(checks)) {
    rules[key].classList.toggle("valid", passed);
    if (passed) score++;
  }

  if (value.length === 0) {
    strengthText.textContent = "Strength: —";
  } else if (score <= 2) {
    strengthText.textContent = "Strength: Weak";
  } else if (score <= 4) {
    strengthText.textContent = "Strength: Medium";
  } else {
    strengthText.textContent = "Strength: Strong";
  }
}

passwordInput.addEventListener("input", (e) => {
  checkPassword(e.target.value);
});

toggleBtn.addEventListener("click", () => {
  const isHidden = passwordInput.type === "password";
  passwordInput.type = isHidden ? "text" : "password";
  toggleBtn.textContent = isHidden ? "Hide" : "Show";
});