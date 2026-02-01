const ADMIN_PASSWORD = "12345"; // 👈 apna password yahan change karna

function login() {
  const pass = document.getElementById("password").value;

  if (pass === ADMIN_PASSWORD) {
    document.getElementById("loginBox").style.display = "none";
    document.getElementById("adminPanel").style.display = "block";
  } else {
    alert("Wrong password ❌");
  }
}

function addPost() {
  const title = document.getElementById("title").value;
  const content = document.getElementById("content").value;

  if (!title || !content) {
    alert("Title aur content likho");
    return;
  }

  const blogs = JSON.parse(localStorage.getItem("blogs")) || [];

  blogs.unshift({
    title,
    content,
    date: new Date().toDateString(),
    likes: 0,
    dislikes: 0,
    comments: []
  });

  localStorage.setItem("blogs", JSON.stringify(blogs));
  alert("Post Published ✅");
}
