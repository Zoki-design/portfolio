// document.getElementById('contactForm').addEventListener('submit', function(event) {
//     event.preventDefault(); // Prevent the form from submitting normally

//     const name = document.getElementById('name').value;
//     const email = document.getElementById('email').value;
//     const message = document.getElementById('message').value;

//     // For demonstration purposes, we will just log the values to the console
//     console.log('Name:', name);
//     console.log('Email:', email);
//     console.log('Message:', message);

//     // Clear the form
//     document.getElementById('contactForm').reset();
//     alert('Thank you for your message!');
// });

const roles = ["Frontend Developer", "Backend Developer", "Graphic Designer"];
const textElement = document.getElementById("dynamic-text");

let roleIndex = 0; // Which role we're on
let charIndex = 0; // Which character we're on in the current role
let deleting = false; // Whether we're deleting text

// Function to handle typing and deleting
function typeEffect() {
    const currentRole = roles[roleIndex];

    // Add or remove text
    if (!deleting) {
        textElement.textContent = currentRole.slice(0, charIndex++);
        if (charIndex > currentRole.length) {
            deleting = true; // Start deleting after fully typed
            setTimeout(typeEffect, 1000); // Pause before deleting
            return;
        }
    } else {
        textElement.textContent = currentRole.slice(0, charIndex--);
        if (charIndex < 0) {
            deleting = false; // Move to next role after deleting
            roleIndex = (roleIndex + 1) % roles.length; // Loop to the first role
            setTimeout(typeEffect, 500); // Pause before typing the next role
            return;
        }
    }

    // Adjust speed for typing and deleting
    setTimeout(typeEffect, deleting ? 50 : 100);
}

// Start the effect
typeEffect();