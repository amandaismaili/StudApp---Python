const form = document.querySelector("#register-form")

form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const body = new URLSearchParams();

    const username = document.getElementById("username");
    body.append("username", username.value);

    const email = document.getElementById("email");
    body.append("email", email.value);

    const name = document.getElementById("name");
    body.append("name", name.value);

    const surname = document.getElementById("surname");
    body.append("surname", surname.value);

    const university = document.getElementById("university");
    body.append("university", university.value);

    const degree = document.getElementById("degree");
    body.append("degree", degree.value);

    const level = document.getElementById("level");
    body.append("level", level.value);

    const year = document.getElementById("year");
    body.append("year", year.value);

    const pw = document.getElementById("password");
    body.append("password", pw.value); 
})