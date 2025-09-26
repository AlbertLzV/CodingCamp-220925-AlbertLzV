welcomeMessage();

/// Welcome Message
function welcomeMessage() {
    let username = prompt("Please enter your name:");
    if (username) {
        document.getElementById("username").textContent = username;
    } else {
        alert("Welcome to my portfolio!");
    }
}

/// Form Validation
function validateForm() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let message = document.getElementById("message").value;

    console.log(name, email, message);
    if (name === "" || email === "" || message === "") {
        alert("Please fill in all fields.");
    } else {
        alert(`Thanks, ${name}! Form submitted successfully!`);
    }
}
