 const btn = document.getElementById("btn");
        btn.onclick = function () {

            const name = document.getElementById("Name").value.trim();
            const email = document.getElementById("email").value.trim();
            const message = document.getElementById("message").value.trim();

            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            let popup = document.createElement("div");

            if (name === "") {

                popup.className = "empty-alert";
                popup.innerHTML = "👤 Name cannot be empty.";

            }

            else if (email === "") {

                popup.className = "empty-alert";
                popup.innerHTML = "✉️ Email cannot be empty.";

            }

            else if (!emailRegex.test(email)) {

                popup.className = "invalid-alert";
                popup.innerHTML = "❌ Invalid Email Address.";

            }

            else if (message === "") {

                popup.className = "empty-alert";
                popup.innerHTML = "💬 Message cannot be empty.";

            }

            else {

                popup.className = "success-alert";
                popup.innerHTML = `✅ Thank you ${name}! Your message has been received.`;

                document.querySelector(".contact-form").reset();

            }

            document.body.appendChild(popup);

            setTimeout(() => {
                popup.remove();
            }, 2000);

        };


        document.querySelectorAll(".flip-card").forEach(card => {

            card.addEventListener("click", () => {
                card.classList.toggle("active");
            });

            card.addEventListener("mouseleave", () => {
                card.classList.remove("active");
            });

        });
