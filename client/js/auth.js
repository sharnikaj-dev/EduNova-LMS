const loginBtn = document.getElementById("loginBtn");
const registerBtn = document.getElementById("registerBtn");

const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");

// Switch to Register
registerBtn.addEventListener("click", () => {

    registerBtn.classList.add("active");
    loginBtn.classList.remove("active");

    loginForm.style.display = "none";
    registerForm.style.display = "block";

});

// Switch to Login
loginBtn.addEventListener("click", () => {

    loginBtn.classList.add("active");
    registerBtn.classList.remove("active");

    registerForm.style.display = "none";
    loginForm.style.display = "block";

});
function togglePassword(id, icon){

    const input = document.getElementById(id);

    if(input.type==="password"){

        input.type="text";

        icon.classList.replace("fa-eye","fa-eye-slash");

    }else{

        input.type="password";

        icon.classList.replace("fa-eye-slash","fa-eye");

    }

}