document.addEventListener("DOMContentLoaded", function () {
    // Register user

const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const user = {
            username: document.getElementById("username").value,
            email: document.getElementById("email").value,
            password: document.getElementById("password").value,
            address: document.getElementById("address").value,
            location: document.getElementById("location").value
        };

        fetch('http://localhost:8080/api/users/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(user)
        })
        .then(response => response.text()) 
        .then(data => {
           
            if (data === "User Registered") {
                alert(data);
                window.location.href = 'foodItems.html'; 
            }else{
                alert("User already Exist..");
            }
        })
        .catch(error => {
            console.error('Error:', error);
            alert("Something went wrong!");
        });
    });
}


    
const loginForm = document.getElementById("loginForm");
if (loginForm) {
    loginForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const user = {
            username: document.getElementById("username").value,
            password: document.getElementById("password").value,
        };

        fetch(`http://localhost:8080/api/users/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(user)
        })
        .then(response => response.text())
        .then(data => {
            alert(data); 
            if (data === "Login successful!") {
                window.location.href = 'foodItems.html'; 
            }
        })
        .catch(error => {
            console.error('Error:', error);
            alert("Something went wrong!");
        });
    });
}

    
});
