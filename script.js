
// Get the login form
const loginForm = document.getElementById("loginForm");

// Login form submit event
loginForm.addEventListener("submit", function(event) {

    // Prevent page refresh
    event.preventDefault();

    // Get username
    const username =
        document.getElementById("username").value;

    // Get password
    const password =
        document.getElementById("password").value;

    // Get Remember Me checkbox
    const remember =
        document.getElementById("remember").checked;

    // Check username and password
    if (username === "" || password === "") {

        alert("Please enter username and password");

        return;
    }

    // Remember username
    if (remember) {

        localStorage.setItem("username", username);

    } else {

        localStorage.removeItem("username");

    }

    // Display success message
    alert("Welcome " + username + "!");

});

// Sign Up button
const signupBtn =
    document.getElementById("signupBtn");

signupBtn.addEventListener("click", function() {

    alert("Welcome to Sign Up!");

});


