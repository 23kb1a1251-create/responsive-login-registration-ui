// Registration

const registerForm = document.getElementById("registerForm");

if (registerForm) {

    registerForm.addEventListener("submit", function (e) {

        e.preventDefault();

        let password =
            document.getElementById("password").value;

        let confirmPassword =
            document.getElementById("confirmPassword").value;

        let message =
            document.getElementById("registerMsg");

        if (password !== confirmPassword) {

            message.innerHTML = "Passwords do not match";
            message.style.color = "red";
            return;
        }

        message.innerHTML =
            "Registration Successful! Redirecting to Login Page...";
        message.style.color = "green";

        setTimeout(function () {

            window.location.href = "login.html";

        }, 2000);

    });

}


// Login

const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function (e) {

        e.preventDefault();

        let email =
            document.getElementById("loginEmail").value;

        let password =
            document.getElementById("loginPassword").value;

        let message =
            document.getElementById("loginMsg");

        if (email === "" || password === "") {

            message.innerHTML =
                "Please fill all fields";
            message.style.color = "red";
            return;
        }

        message.innerHTML = "Login Successful!";
        message.style.color = "green";

    });

}