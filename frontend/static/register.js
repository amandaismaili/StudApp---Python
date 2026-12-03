const form = document.querySelector("#register-form");

form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const body = {
        username: document.getElementById("username").value,
        email: document.getElementById("email").value,
        name: document.getElementById("name").value,
        surname: document.getElementById("surname").value,
        university: document.getElementById("university").value,
        degree: document.getElementById("degree").value,
        level: document.getElementById("level").value,
        year: Number(document.getElementById("year").value),
        password: document.getElementById("password").value
    };
    
    const response = await fetch("/user/register", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(body)
    });

    if(response.status == 400){
        const answ = await response.json();
        alert(answ.detail);
        return;
    }

    if(!response.ok){
        alert("Make sure that all fields are filled in correctly!");
        return;
    }

    window.location.href = "/login";
})