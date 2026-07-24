// =====================================
// AgriConnect AI - login.js
// =====================================

// Typing Animation

const typingText = document.getElementById("typingText");

const messages = [
    "Smart Farming Starts Here",
    "AI Powered Agriculture",
    "Helping Farmers Grow Better",
    "Crop • Fertilizer • Market"
];

let msgIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    let current = messages[msgIndex];

    if (!deleting) {

        typingText.textContent = current.substring(0, charIndex++);
    } else {

        typingText.textContent = current.substring(0, charIndex--);
    }

    let speed = deleting ? 40 : 80;

    if (!deleting && charIndex === current.length + 1) {

        deleting = true;
        speed = 1500;
    }

    if (deleting && charIndex === 0) {

        deleting = false;
        msgIndex = (msgIndex + 1) % messages.length;
    }

    setTimeout(typeEffect, speed);

}

typeEffect();


// =====================================
// Password Toggle
// =====================================

const password = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");

togglePassword.addEventListener("click", () => {

    if (password.type === "password") {

        password.type = "text";

        togglePassword.innerHTML =
            '<i class="fa-solid fa-eye-slash"></i>';

    } else {

        password.type = "password";

        togglePassword.innerHTML =
            '<i class="fa-solid fa-eye"></i>';
    }

});


// =====================================
// Login & Signup Toggle
// =====================================

const loginBtn = document.getElementById("loginBtn");
const signupBtn = document.getElementById("signupBtn");

const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");

loginBtn.addEventListener("click", () => {

    loginBtn.classList.add("active");
    signupBtn.classList.remove("active");

    loginForm.classList.remove("hide");
    signupForm.classList.add("hide");

});

signupBtn.addEventListener("click", () => {

    signupBtn.classList.add("active");
    loginBtn.classList.remove("active");

    signupForm.classList.remove("hide");
    loginForm.classList.add("hide");

});


// =====================================
// Signup
// =====================================

signupForm.addEventListener("submit", function (e) {

    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("signupEmail").value.trim();
    let pass = document.getElementById("signupPassword").value.trim();

    if (name === "" || email === "" || pass === "") {

        alert("Please fill all fields.");
        return;

    }

    const user = {

        name: name,
        email: email,
        password: pass

    };

    localStorage.setItem("agriUser", JSON.stringify(user));

    alert("Account Created Successfully!");

    signupForm.reset();

    loginBtn.click();

});


// =====================================
// Login Validation
// =====================================

const loading = document.getElementById("loading");

loginForm.addEventListener("submit", function (e) {

    e.preventDefault();

    let role = document.getElementById("role").value;
    let email = document.getElementById("email").value.trim();
    let pass = document.getElementById("password").value.trim();

    if (role === "") {

        alert("Please select your role.");
        return;

    }

    if (email === "") {

        alert("Please enter email.");
        return;

    }

    if (pass === "") {

        alert("Please enter password.");
        return;

    }

    loading.style.display = "block";

    setTimeout(() => {

        loading.style.display = "none";

        const savedUser =
            JSON.parse(localStorage.getItem("agriUser"));

        if (savedUser) {

            if (
                savedUser.email === email &&
                savedUser.password === pass
            ) {

                localStorage.setItem(
                    "loggedIn",
                    "true"
                );

                localStorage.setItem(
                    "userName",
                    savedUser.name
                );

                window.location.href = "dashboard.html";

            } else {

                alert("Incorrect Email or Password.");

            }

        } else {

            if (
                email === "admin@gmail.com" &&
                pass === "admin123"
            ) {

                localStorage.setItem(
                    "loggedIn",
                    "true"
                );

                localStorage.setItem(
                    "userName",
                    "Administrator"
                );

                window.location.href = "dashboard.html";

            } else {

                alert(
                    "No account found. Please Sign Up first."
                );

            }

        }

    }, 2000);

});


// =====================================
// Enter Key Support
// =====================================

document.addEventListener("keypress", function (e) {

    if (e.key === "Enter") {

        const activeForm =
            loginForm.classList.contains("hide")
                ? signupForm
                : loginForm;

        activeForm.requestSubmit();

    }

});


// =====================================
// Welcome Message
// =====================================

window.onload = function () {

    console.log("🌾 Welcome to AgriConnect AI");

};