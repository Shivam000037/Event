
const form = document.getElementById("registrationForm");
const message = document.getElementById("message");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    // Get form values
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const mobile = document.getElementById("mobile").value.trim();
    const eventName = document.getElementById("event").value;
    const year = document.querySelector('input[name="year"]:checked');

    // Check empty fields
    if (name === "" || email === "" || mobile === "" ||
        eventName === "" || year === null) {

        message.innerText = "Please fill all the fields!";
        message.className = "error";
        return;
    }

    // Check mobile number
    if (!/^[0-9]{10}$/.test(mobile)) {
        message.innerText = "Enter a valid 10-digit mobile number!";
        message.className = "error";
        return;
    }

    // Check email
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        message.innerText = "Enter a valid email address!";
        message.className = "error";
        return;
    }

    // Show success message
    message.innerText = "Registration successful for " + name + "!";
    message.className = "success";

    form.reset();
});
