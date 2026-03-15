// Switches between Login and Register views
function showLogin() {
    document.getElementById('register-box').style.display = 'none';
    document.getElementById('login-box').style.display = 'block';
}

function showRegister() {
    document.getElementById('login-box').style.display = 'none';
    document.getElementById('register-box').style.display = 'block';
}

// Handles Registration
function registerUser() {
    const user = document.getElementById('reg-username').value;
    const pass = document.getElementById('reg-password').value;

    if (user === "" || pass === "") {
        alert("Please enter both a Student ID and Password.");
        return;
    }

    // Save user to browser memory
    localStorage.setItem(user, pass);
    alert("Registration Successful! Please login now.");
    showLogin();
}

// Handles Login
function loginUser() {
    const user = document.getElementById('login-username').value;
    const pass = document.getElementById('login-password').value;
    
    const savedPassword = localStorage.getItem(user);

    if (savedPassword && savedPassword === pass) {
        // Success: Hide login, show dashboard
        document.getElementById('auth-screen').style.display = 'none';
        document.getElementById('dashboard').style.display = 'block';
        document.getElementById('display-name').innerText = user;
    } else {
        document.getElementById('error-msg').innerText = "Incorrect ID or Password.";
    }
}

// Simple Logout
function logout() {
    location.reload();
}