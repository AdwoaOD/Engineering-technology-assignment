// Mobile menu toggle !
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {
  navLinks.classList.toggle("open");

  // checks whether the menu is open or closed
  const isOpen = navLinks.classList.contains("open");
  menuToggle.setAttribute("aria-expanded", isOpen);
});

//  Contact form validation !
const form = document.getElementById("contactForm");

if (form) {
  form.addEventListener("submit", function (event) {
    event.preventDefault(); // stop the page from reloading

    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const message = document.getElementById("message");
    const success = document.getElementById("formSuccess");

    let isValid = true;
    success.textContent = "";

    // Checks name
    if (name.value.trim() === "") {
      showError(name, "nameError", "Please enter your name.");
      isValid = false;
    } else {
      clearError(name, "nameError");
    }

     // Checks email (must look like something@something.something)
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

      if (message.value.trim().length < 10) {
      showError(message, "messageError", "Message must be at least 10 characters.");
      isValid = false;
    } else {
      clearError(message, "messageError");
    }

    // If everything is fine, show success and clear the form
    if (isValid) {
      success.textContent = "Thanks, " + name.value.trim() + "! Your message has been sent.";
      form.reset();
    }
  });
}

  
// shows a red error message under a box
function showError(input, errorId, text) {
  document.getElementById(errorId).textContent = text;
  input.classList.add("invalid");
}

// removes the error message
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
