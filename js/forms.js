document.addEventListener("DOMContentLoaded", function () {
    var customForm = document.getElementById("custom-order-form");
    if (customForm) {
        var dateField = document.getElementById("required-date");
        dateField.min = new Date().toISOString().split("T")[0];

        customForm.addEventListener("submit", function (event) {
            event.preventDefault();
            var message = document.getElementById("custom-order-message");
            message.textContent = "Thank you! Your custom cake enquiry has been checked in this demo. It has not been sent to Porto's.";
            customForm.reset();
            dateField.min = new Date().toISOString().split("T")[0];
        });
    }

    var contactForm = document.getElementById("contact-form");
    if (contactForm) {
        contactForm.addEventListener("submit", function (event) {
            event.preventDefault();
            document.getElementById("contact-form-message").textContent = "Thank you for your message. This demo form does not send messages to the bakery.";
            contactForm.reset();
        });
    }
});
