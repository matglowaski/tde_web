const url = "https://jsonplaceholder.typicode.com/posts";
const btnLoad = document.getElementById("load");
const btnSend = document.getElementById("send");
const postsDiv = document.getElementById("posts");
const statusMsg = document.getElementById("status");

btnLoad.onclick = async () => {
    try {
        postsDiv.innerHTML = "";
        statusMsg.textContent = "Carregando...";
        const res = await fetch(url);
        if (!res.ok) throw new Error("Falha ao carregar dados");
        const data = await res.json();
        data.slice(0, 5).forEach(p => {
            const div = document.createElement("div");
            div.className = "card";
            div.innerHTML = `<h3>${p.title}</h3><p>${p.body}</p>`;
            postsDiv.appendChild(div);
        });
        statusMsg.textContent = "Dados carregados com sucesso.";
    } catch (err) {
        statusMsg.textContent = "Erro: " + err.message;
    }
};

btnSend.onclick = async () => {
    try {
        statusMsg.textContent = "Enviando...";
        const payload = {
            title: document.getElementById("title").value,
            body: document.getElementById("body").value,
            userId: 1
        };
        const res = await fetch(url, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
        });
        if (!res.ok) throw new Error("Falha ao enviar post");
        const data = await res.json();
        statusMsg.textContent = "Post criado. ID: " + data.id;
    } catch (err) {
        statusMsg.textContent = "Erro: " + err.message;
    }
};
