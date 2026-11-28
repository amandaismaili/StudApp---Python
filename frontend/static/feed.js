/* <article class="content-section py-3 px-4 mb-4">
    <div class="d-flex align-items-start gap-4">
        <div class="flex-grow-1"> 
            <div class="article-metadata mb-2">
                <a class="me-2" href="#">{{post.author.username}}</a>
                <small class="text-body-secondary">{{post.date_posted}}</small>
            </div>
            <h2>
                <a class="article-title" href="#">{{post.title}}</a>
            </h2>
            <p class="article-text">{{post.text}}</p>

            {% for reply in post.replies %}
                <div class="article-metadata mb-2">
                    <a class="me-2" href="#">{{reply.author.username}}</a>
                    <small class="text-body-secondary">{{reply.date_posted}}</small>
                </div>
                <p class="article-text">{{reply.text}}</p>
            {% endfor %}
        </div>
    </div>
  </article>**/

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