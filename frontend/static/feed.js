async function loadFeed () {
    const response = await fetch("/section");
    const questions = await response.json();
    const mainFeed = document.querySelector("#feed");

    for(const ques of questions){
        const article = document.createElement("article");
        article.className = "content-section py-3 px-4 mb-4";

        const title = document.createElement("h2");
        title.textContent = ques.title;

        const author = document.createElement("small");
        author.className = "text-body-secondary d-block mb-2";
        author.textContent = ques.author.username;

        const text = document.createElement("p");
        text.textContent = ques.text;

        article.append(title, author, text);

        for(const reply of ques.replies){
            const replyBox = document.createElement("div");
            replyBox.className = "ms-4 mt-3";

            const replyAuthor = document.createElement("small");
            replyAuthor.textContent = reply.author.username;

            const replyText = document.createElement("p");
            replyText.textContent = reply.text;

            replyBox.append(replyAuthor, replyText);
            article.append(replyBox);
        }
        
        mainFeed.appendChild(article);
    }
}

loadFeed();

async function makeQuestion() {
    const form = document.querySelector("#question-form");

    form.addEventListener("submit", async (event) => {
            event.preventDefault();
            const token = localStorage.getItem("token");
            if (!token) {
                window.location.href = "/login";
                return;
            }

            const title = document.getElementById("q-title").value;
            const text = document.getElementById("q-text").value;

            const response = await fetch("/section/questions", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}` 
                },
                body: JSON.stringify({"title": title, "text": text})
            });

            if(response.status == 401){
                localStorage.removeItem("token");
                window.location.href = "/";
                return;
            }

            if(!response.ok){
                alert("Couldn't post the question. Make sure the title contains at least 10 characters.");
                return;
            }

            window.location.reload();
        });
}

makeQuestion();