const buttons = document.querySelectorAll(".complete-btn");
const progressBar = document.querySelector(".progress-bar");

buttons.forEach((button, index) => {

    const step = button.closest(".roadmap-step");

    if (localStorage.getItem(`step-${index}`) === "completed") {
        step.classList.add("completed");
        button.innerHTML = "✔ Completed";
    }

    // Button Click
    button.addEventListener("click", () => {

        step.classList.toggle("completed");

        if (step.classList.contains("completed")) {
            button.innerHTML = "✔ Completed";
            localStorage.setItem(`step-${index}`, "completed");
        } else {
            button.textContent = "Complete";
            localStorage.removeItem(`step-${index}`);
        }

        updateProgress();

    });

});

function updateProgress() {

    const totalSteps = document.querySelectorAll(".roadmap-step").length;
    const completedSteps = document.querySelectorAll(".roadmap-step.completed").length;

    const percentage = (completedSteps / totalSteps) * 100;

    progressBar.style.width = percentage + "%";

}

updateProgress();