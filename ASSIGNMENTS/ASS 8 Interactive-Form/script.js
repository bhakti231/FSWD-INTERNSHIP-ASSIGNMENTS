document.getElementById("myForm").addEventListener("submit", function(event) {
    event.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let message = document.getElementById("message");

    if (name === "" || email === "") {
        message.textContent = "Please fill all fields.";
        message.style.color = "red";
    } else {
        message.textContent = "Form submitted successfully!";
        message.style.color = "green";
    }
});