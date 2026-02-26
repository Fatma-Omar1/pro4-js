let login =document.getElementById("login");
login.onclick=function(e){
    e.preventDefault();
 const email = document.getElementById("email").value.trim();
 const password = document.getElementById("password").value.trim();
 const rememberMe = document.getElementById("checkbox").checked;
     if (!email || !password) {
      alert("Please fill in all fields.");
      return;
    }
     const storedUser = localStorage.getItem("user");
  if (!storedUser) {
    alert("No registered user found. Please register first.");
    return;
  }

  const userData = JSON.parse(storedUser);

  if (email === userData.email && password === userData.password) {
    alert("Login successful!");
    window.location.href = "index.html";
  } else {
    alert("Invalid email or password.");
  }
};
