
const form = document.getElementById("registrationForm");
const message = document.getElementById("message");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const phone = document.getElementById("phone").value;
    const gender = document.getElementById("gender").value;
    const dob = document.getElementById("dob").value;
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    if (password !== confirmPassword) {
        message.style.color = "red";
        message.textContent = "Passwords do not match!";
        return;
    }

    const user = {
        name,
        email,
        phone,
        gender,
        dob
    };

    console.log("Registration Details:", user);

    message.style.color = "green";
    message.textContent = "Registration Successful!";

    form.reset();
});

form.addEventListener("reset", function() {
    message.textContent = "";
});
