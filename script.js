console.log("DEXCODE website loaded successfully!");
// DEXCODE WhatsApp Contact Form

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    // Get form information
    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const service = document.getElementById("service").value;

    const message = document.getElementById("message").value.trim();

    // WhatsApp number
    const phoneNumber = "+2348137229353";

    // Create enquiry message
    const whatsappMessage = `
*NEW PROJECT ENQUIRY*
*DEXCODE DIGITAL SOLUTIONS*

Name: ${name}

Email: ${email}

Service Required: ${service}

Project Details:
${message}

Sent through DEXCODE Website.
`;

    // Encode message
    const encodedMessage = encodeURIComponent(whatsappMessage);

    // Open WhatsApp
    const whatsappURL =
        `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

    window.open(whatsappURL, "_blank");

});