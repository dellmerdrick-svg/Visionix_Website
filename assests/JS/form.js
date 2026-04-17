function signin() {
            
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    const storedUser = sessionStorage.getItem("user");
    const storedPass = sessionStorage.getItem("password");
    
    if (username === storedUser && password === storedPass) {
        alert("Login successful!");
        window.location.href = "dashboard.html";
    } else {
        alert("Invalid username or password.");
    }
}
function signUp() {
    const name = document.getElementById("name").value;
    const username = document.getElementById("username").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    
    if (name && username && email && password.length >= 6) {
        sessionStorage.setItem("user", username);
        alert("Account created successfully!");
        window.location.href = "sign-in.html";
    } else {
        alert("Please fill out all fields correctly.");
    }
}