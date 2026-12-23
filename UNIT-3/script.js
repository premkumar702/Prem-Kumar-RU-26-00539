const details = document.getElementById("details");
const button = document.getElementById("btn");

button.addEventListener("click", () => {
    const isHidden = details.hidden;

    details.hidden = !isHidden;
    button.textContent = isHidden ? "Hide Details" : "Show Details";
});