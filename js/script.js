
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {
  navLinks.classList.toggle("open");


  const isOpen = navLinks.classList.contains("open");
  menuToggle.setAttribute("aria-expanded", isOpen);
});


const form = document.getElementById("contactForm");

if (form) {
  form.addEventListener("submit", function (event) {
    event.preventDefault(); 

    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const message = document.getElementById("message");
    const success = document.getElementById("formSuccess");

    let isValid = true;
    success.textContent = "";

    if (name.value.trim() === "") {
      showError(name, "nameError", "Please enter your name.");
      isValid = false;
    } else {
      clearError(name, "nameError");
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email.value.trim() === "") {
      showError(email, "emailError", "Please enter your email.");
      isValid = false;
    } else if (!emailPattern.test(email.value.trim())) {
      showError(email, "emailError", "Please enter a valid email address.");
      isValid = false;
    } else {
      clearError(email, "emailError");
    }

      if (message.value.trim().length < 5) {
      showError(message, "messageError", "Message must be at least 5 characters.");
      isValid = false;
    } else {
      clearError(message, "messageError");
    }

  
    if (isValid) {
      success.textContent = "Thanks, " + name.value.trim() + "! Your message has been sent.";
      form.reset();
    }
  });
}

function showError(input, errorId, text) {
  document.getElementById(errorId).textContent = text;
  input.classList.add("invalid");
}

function clearError(input, errorId) {
  document.getElementById(errorId).textContent = "";
  input.classList.remove("invalid");
}

const video = document.getElementById("myVideo");

document.addEventListener("keydown", (event) => {
  if (event.code === "Space") {
    event.preventDefault();
    if (video.paused) {
      video.play();
    } else {
      video.pause();
    }
  }
});

const toggleBtn = document.getElementById("dark-mode-toggle");

if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark-mode");
  toggleBtn.textContent = "☀️ Light Mode";
}

toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");

  if (document.body.classList.contains("dark-mode")) {
    localStorage.setItem("theme", "dark");
    toggleBtn.textContent = "☀️ Light Mode";
  } else {
    localStorage.setItem("theme", "light");
    toggleBtn.textContent = "🌙 Dark Mode";
  }
});
