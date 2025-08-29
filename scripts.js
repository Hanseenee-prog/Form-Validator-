const username = document.getElementById("username");
const password = document.getElementById("password");
const password2 = document.getElementById("password2");

function showError(input, message) {
    const formControl = input.parentElement;
    formControl.className = "form-control error";
    const small = formControl.querySelector("small");
    small.innerText = message;
}

function showSuccess(input) {
    const formControl = input.parentElement;
    formControl.className = "form-control success";
}

function checkUsername() {
    if (username.value === "") {
        showError(username, "Username is required");
        isValid = false;
    }
    else {
        showSuccess(username);
    }
}

function checkPassword() {
    if (password.value === "") {
        showError(password, "Password is required");
        isValid = false;
    }
    else {
        showSuccess(password);
    }
}

function checkConfirmPassword() {
    if (password2.value === "") {
        showError(password2, "Please Confirm your Password");
        isValid = false;
    }
    else {
        showSuccess(password2);
    }
}

function checkPasswordsMatch() {
    if (password.value !== password2.value) {
        showError(password2, "Passwords do not match");
        isValid = false;
    }
}

const form = document.getElementById("form");
form.addEventListener("submit", function(e) {
    let isValid = true;

    e.preventDefault();
    checkUsername();
    checkPassword();
    checkConfirmPassword();
    checkPasswordsMatch();
});
