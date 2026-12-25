
// TARGET POINT | SKT

document.addEventListener("DOMContentLoaded", function () {

  const menuBtn = document.getElementById("menuBtn");
  const loginBtn = document.getElementById("loginBtn");
  const signupBtn = document.getElementById("signupBtn");

  const emailInput = document.getElementById("email");
  const passwordInput = document.getElementById("password");
  const message = document.getElementById("message");

  // Mobile menu
  if (menuBtn) {
    menuBtn.addEventListener("click", function () {
      const nav = document.querySelector(".nav");

      if (nav) {
        nav.classList.toggle("active");
      }
    });
  }

  // Show messages
  function showMessage(text, color) {
    if (message) {
      message.textContent = text;
      message.style.color = color;
    }
  }

  // Validate form
  function validateForm() {
    const email = emailInput?.value.trim();
    const password = passwordInput?.value;

    if (!email || !password) {
      showMessage("تکایە هەموو خانەکان پڕ بکەرەوە.", "#ff6464");
      return false;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showMessage("ئیمەیڵەکەت دروست نییە.", "#ff6464");
      return false;
    }

    if (password.length < 8) {
      showMessage("وشەی نهێنی دەبێت لانیکەم ٨ پیت بێت.", "#ff6464");
      return false;
    }

    return true;
  }

  // Login
  if (loginBtn) {
    loginBtn.addEventListener("click", function () {
      if (!validateForm()) return;

      showMessage(
        "سیستەمی چوونەژوورەوە هێشتا پەیوەندی بە سێرڤەرەوە نییە.",
        "#d6ad55"
      );
    });
  }

  // Sign up
  if (signupBtn) {
    signupBtn.addEventListener("click", function () {
      if (!validateForm()) return;

      showMessage(
        "تۆمارکردن هێشتا چالاک نەکراوە. پێویستی بە سیستەمی ئەکاونتە.",
        "#d6ad55"
      );
    });
  }

  // Clear message when typing
  [emailInput, passwordInput].forEach(function (input) {
    if (input) {
      input.addEventListener("input", function () {
        showMessage("", "");
      });
    }
  });

});
