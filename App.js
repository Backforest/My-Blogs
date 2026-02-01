const blogs = JSON.parse(localStorage.getItem("blogs")) || [];
const container = document.getElementById("blogs");

function save() {
  localStorage.setItem("blogs", JSON.stringify(blogs));
}

function render() {
  container.innerHTML = "";

  blogs.forEach((post, i) => {
    const div = document.createElement("div");
    div.className = "post";

    div.innerHTML = `
      <h2>${post.title}</h2>
      <small>${post.date}</small>
      <p>${post.content}</p>

      <button onclick="like(${i})">👍 ${post.likes}</button>
      <button onclick="dislike(${i})">👎 ${post.dislikes}</button>

      <h4>Comments</h4>
      ${post.comments.map(c => `<p>💬 ${c}</p>`).join("")}
      <input id="c${i}" placeholder="Comment">
      <button onclick="comment(${i})">Post</button>
    `;

    container.appendChild(div);
  });
}

function like(i) {
  blogs[i].likes++;
  save();
  render();
}

function dislike(i) {
  blogs[i].dislikes++;
  save();
  render();
}

function comment(i) {
  const input = document.getElementById("c" + i);
  if (!input.value) return;

  blogs[i].comments.push(input.value);
  input.value = "";
  save();
  render();
}

render();
