function updateDateTime() {
    const now = new Date();

    const options = {
        weekday: "long",
        year: "numeric",
        month: "2-digit",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour24: true
    };

    const dateTime = document.getElementById("datetime");

    if (dateTime) {
        dateTime.textContent = now.toLocaleString("en-IN", options);
    }
}

updateDateTime();

// setInterval(updateDateTime, 1000);

const town = "Tiptur, Karnataka";

document.getElementById("location").innerHTML = `
<i class="fa-solid fa-location-dot"></i>
<a href="https://www.google.com/maps/search/${encodeURIComponent(town)}"
target="_blank">
${town}
</a>
`;