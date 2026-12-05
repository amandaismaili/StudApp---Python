const token = localStorage.getItem("token");

const logoutBtn = document.getElementById("logout-btn");

if (token) {
    //hide login btn register btn
    document.getElementById("login-btn").classList.add("d-none");
    document.getElementById("register-btn").classList.add("d-none");

    //show logout btn

    logoutBtn.classList.remove("d-none")
}

document.getElementById("logout-btn").addEventListener("click", () => {
    // remove the token from localStorage, then send the user to "/"
    localStorage.removeItem("token");
    window.location.href = "/"
})