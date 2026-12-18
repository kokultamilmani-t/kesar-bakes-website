const form = document.getElementById("enquiryForm");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const product = document.getElementById("product").value;
    const message = document.getElementById("message").value.trim();

    if (name === "" || email === "" || phone === "" ||
        product === "" || message === "") {

        alert("Please fill in all required fields.");
        return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        alert("Please enter a valid email address.");
        return;
    }

    if (!/^[0-9]{10}$/.test(phone)) {
        alert("Please enter a valid 10-digit phone number.");
        return;
    }

    alert("Thank you! Your enquiry has been submitted successfully.");

    form.reset();
});