function formatDisplayName(rawInput) {
  const trimmed = rawInput.trim();
  if (!trimmed) return "Student";

  const namePart = trimmed.includes("@") ? trimmed.split("@")[0] : trimmed;

  return namePart
    .replace(/[._-]+/g, " ")
    .split(" ")
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function handleSignIn(event) {
  event.preventDefault();

  const identifierInput = document.getElementById("userIdentifier").value;
  const passwordInput = document.getElementById("userPassword").value;
  const errorBox = document.getElementById("errorBox");

  if (!identifierInput.trim() || !passwordInput.trim()) {
    errorBox.style.display = "block";
    return;
  }

  errorBox.style.display = "none";
const userName = formatDisplayName(identifierInput);
  localStorage.setItem("studyflow_username", userName);

  // Change "common page.html" to your dashboard file name if different
  window.location.href = "common page.html";
}

function togglePasswordVisibility() {
  const pwdField = document.getElementById("userPassword");
  const toggleBtn = document.querySelector(".toggle-password");

  if (pwdField.type === "password") {
    pwdField.type = "text";
    toggleBtn.textContent = "Hide";
  } else {
    pwdField.type = "password";
    toggleBtn.textContent = "Show";
  }
}

function fillDemoUser() {
  document.getElementById("userIdentifier").value = "Ahamed";
  document.getElementById("userPassword").value = "studyflow2025";
}