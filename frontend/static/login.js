const form = document.querySelector("#login-form");

form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const body = new URLSearchParams();

    const username = document.getElementById("username");
    body.append("username", username.value);

    const pw = document.getElementById("password");
    body.append("password", pw.value); 

    const response = await fetch("/user/login", {
        method: "POST",
        body: body
    })

    if(!response.ok){
        alert("There was an error logging in.");
        return;
    }
    
    const data = await response.json()
    localStorage.setItem("token", data.access_token);
    window.location.href = "/";
});