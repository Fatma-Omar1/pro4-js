let register =document.getElementById("register");

register.onclick=function(e){
    e.preventDefault();
 const fname = document.getElementById("fname").value.trim();
 const lname = document.getElementById("lname").value.trim();
 const email = document.getElementById("email").value.trim();
 const password = document.getElementById("password").value.trim();
 const rememberMe = document.getElementById("checkbox").checked;

     if (!fname || !lname || !email || !password) {
      alert("Please fill in all fields.");}
       else {
     const userData = {
      firstName: fname,
      lastName: lname,
      email: email,
      password: password,
      rememberMe: rememberMe,
    };
        localStorage.setItem("user", JSON.stringify(userData));
        alert("Registration successful!");
        window.location.href = "login.html";}       
}