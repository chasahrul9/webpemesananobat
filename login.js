function loginUser() {
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;
  const role = document.getElementById("role").value;

  // simulasi login (tanpa database)
  if (username && password) {
    localStorage.setItem("login", "true");
    localStorage.setItem("role", role);

    if (role === "admin") {
      window.location.href = "index.html";
    } else if (role === "kasir") {
      window.location.href = "index.html";
    } else {
      window.location.href = "index.html";
    }
  } else {
    alert("Username atau password kosong!");
  }

  return false;
}
