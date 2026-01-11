const API = "http://127.0.0.1:5000";

function loadPosts() {
    fetch(`${API}/posts`)
        .then(res => res.json())
        .then(posts => {
            const feed = document.getElementById("feed");
            feed.innerHTML = "";

            posts.forEach(post => {
                const div = document.createElement("div");
                div.innerHTML = `
                    <p>${post[1]}</p>
                    <button onclick="likePost(${post[0]})">Like</button>
                    <button onclick="commentPost(${post[0]})">Comentar</button>
                    <hr>
                `;
                feed.appendChild(div);
            });
        });
}

function createPost() {
    const content = document.getElementById("postContent").value;

    fetch(`${API}/posts`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content })
    }).then(() => {
        document.getElementById("postContent").value = "";
        loadPosts();
    });
}

function likePost(id) {
    fetch(`${API}/likes/${id}`, { method: "POST" });
}

function commentPost(id) {
    const comment = prompt("Escribe tu comentario:");
    if (!comment) return;

    fetch(`${API}/comments/${id}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ comment })
    });
}

loadPosts();

