const skills = [
    {
        icon: "fab fa-html5",
        title: "HTML",
        description: "Built semantic web pages, forms, tables and responsive layouts."
    },
    {
        icon: "fab fa-css3-alt",
        title: "CSS",
        description: "Learned Flexbox, Grid, animations and responsive design."
    },
    {
        icon: "fab fa-js",
        title: "JavaScript",
        description: "Developed interactive websites using DOM manipulation and events."
    },
    {
        icon: "fab fa-python",
        title: "Python",
        description: "Worked with OOP concepts, automation and problem solving."
    },
    {
        icon: "fab fa-github",
        title: "GitHub",
        description: "Learned repositories, commits, branches and version control."
    },
    {
        icon: "fab fa-github",
        title: "Git-Hub 2",
        description: "Learned repositories, commits, branches and version control."
    },

];

const container = document.getElementById("skillsContainer");

if (container) {

    skills.forEach(skill => {

        const card = document.createElement("div");
        card.className = "flip-card";

        card.innerHTML = `
            <div class="flip-card-inner">
                <div class="flip-card-front">
                    <i class="${skill.icon}"></i>
                    <h4>${skill.title}</h4>
                </div>

                <div class="flip-card-back">
                    <h4>${skill.title}</h4>
                    <p>${skill.description}</p>
                </div>
            </div>
        `;

        card.addEventListener("click", () => {
            card.classList.toggle("active");
        });

        container.appendChild(card);
    });

}