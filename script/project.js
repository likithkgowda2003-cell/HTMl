const btn = document.getElementById("btn");

if (btn) {

    btn.addEventListener("click", function () {

        const nameInput = document.getElementById("Name");
        const emailInput = document.getElementById("email");
        const messageInput = document.getElementById("message");
        const form = document.querySelector(".contact-form");

        if (!nameInput || !emailInput || !messageInput) return;

        const name = nameInput.value.trim();
        const email = emailInput.value.trim();
        const message = messageInput.value.trim();

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        const popup = document.createElement("div");

        if (name === "") {

            popup.className = "empty-alert";
            popup.innerHTML = "👤 Name cannot be empty.";

        } else if (email === "") {

            popup.className = "empty-alert";
            popup.innerHTML = "✉️ Email cannot be empty.";

        } else if (!emailRegex.test(email)) {

            popup.className = "invalid-alert";
            popup.innerHTML = "❌ Invalid Email Address.";

        } else if (message === "") {

            popup.className = "empty-alert";
            popup.innerHTML = "💬 Message cannot be empty.";

        } else {

            popup.className = "success-alert";
            popup.innerHTML = `✅ Thank you ${name}! Your message has been received.`;

            if (form) {
                form.reset();
            }
        }

        document.body.appendChild(popup);

        setTimeout(() => {
            popup.remove();
        }, 2000);

    });

}

document.querySelectorAll(".flip-card").forEach(card => {

    card.addEventListener("click", () => {
        card.classList.toggle("active");
    });

    card.addEventListener("mouseleave", () => {
        card.classList.remove("active");
    });

});