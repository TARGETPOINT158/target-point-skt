
// TARGET POINT | SKT
const SUPABASE_URL = "https://baklysdiwclrcintprqz.supabase.co";
const SUPABASE_KEY = "sb_publishable_KJiFyNrzyw7GG_wweEK8EA_rYOWw-2D";

const { createClient } = window.supabase;
const supabaseClient = createClient(SUPABASE_URL, SUPABASE_KEY);

document.addEventListener("DOMContentLoaded", function () {
  const loginBtn = document.getElementById("loginBtn");
  const signupBtn = document.getElementById("signupBtn");
  const emailInput = document.getElementById("email");
  const passwordInput = document.getElementById("password");
  const message = document.getElementById("message");

  function showMessage(text, color = "#d6ad55") {
    if (message) {
      message.textContent = text;
      message.style.color = color;
    }
  }

  function getInputs() {
    const email = emailInput.value.trim();
    const password = passwordInput.value;

    if (!email || !password) {
      showMessage("تکایە ئیمەیڵ و وشەی نهێنی بنووسە.", "#ff6464");
      return null;
    }

    if (password.length < 8) {
      showMessage("وشەی نهێنی دەبێت لانیکەم ٨ پیت بێت.", "#ff6464");
      return null;
    }

    return { email, password };
  }

  signupBtn.addEventListener("click", async function () {
    const values = getInputs();
    if (!values) return;

    signupBtn.disabled = true;
    showMessage("تکایە چاوەڕێ بکە...");

    const { error } = await supabaseClient.auth.signUp({
      email: values.email,
      password: values.password,
      options: {
        emailRedirectTo:
          "https://targetpoint158.github.io/target-point-skt/"
      }
    });

    signupBtn.disabled = false;

    if (error) {
      showMessage("هەڵە: " + error.message, "#ff6464");
    } else {
      showMessage(
        "تۆمارکردنت سەرکەوتوو بوو. تکایە ئیمەیڵەکەت بپشکنە و پشتڕاستی بکەرەوە."
      );
    }
  });

  loginBtn.addEventListener("click", async function () {
    const values = getInputs();
    if (!values) return;

    loginBtn.disabled = true;
    showMessage("چوونەژوورەوە...");

    const { data, error } = await supabaseClient.auth.signInWithPassword({
      email: values.email,
      password: values.password
    });

    loginBtn.disabled = false;

    if (error) {
      showMessage("هەڵە: " + error.message, "#ff6464");
    } else {
      showMessage("بەخێربێیت بۆ TARGET POINT!");
    }
  });

  supabaseClient.auth.getSession().then(({ data }) => {
    if (data.session) {
      showMessage("بەخێربێیت بۆ TARGET POINT!");
    }
  });
});
// TARGET POINT MENU
document.addEventListener("DOMContentLoaded", function () {
  const menuBtn = document.getElementById("menuBtn");
  const navMenu = document.getElementById("navMenu");

  if (!menuBtn || !navMenu) return;

  menuBtn.addEventListener("click", function () {
    navMenu.classList.toggle("active");
  });

  navMenu.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      navMenu.classList.remove("active");
    });
  });
});
