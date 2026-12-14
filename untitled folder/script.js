
const bookingForm = document.getElementById("bookingForm");
const message = document.getElementById("message");

bookingForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const date = document.getElementById("date").value;

    message.textContent =
        "Thank you, " + name + "! Your booking request has been received.";

    bookingForm.reset();

    console.log("Booking information:", {
        name: name,
        email: email,
        date: date
    });
});
