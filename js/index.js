const loggedUser = localStorage.getItem("loggedUser");
const welcomeHeader = document.querySelector(".home-header h1");
const cardBoxes = document.querySelectorAll(".card-box");
const logoutBtn = document.getElementById("logoutBtn");
if (loggedUser) {
    //quand l'utilisateur sing in ,changer le contenu de welcomeheader
    welcomeHeader.textContent = `Welcome, ${loggedUser}!`;
    //logout button
    logoutBtn.classList.remove("d-none");
    // To-Do and Expenses remain accessible
    cardBoxes.forEach(card => {
        const title = card.querySelector("h3").textContent;
        if (title === "To-Do List" || title === "Expenses") {
            card.style.cursor = "pointer";
        }
    });
    // Logout button click 
    logoutBtn.addEventListener("click", () => {
        localStorage.removeItem("loggedUser");
        alert("You have been logged out!");
        location.reload(); 
    });
} else {
    // User not logged in
    welcomeHeader.textContent = "Organize & Save";

    cardBoxes.forEach(card => {
        const title = card.querySelector("h3").textContent;
        if (title === "To-Do List" || title === "Expenses") {
            card.style.cursor = "not-allowed";
            card.addEventListener("click", (e) => {
                e.preventDefault();
                alert("You must log in to access this page.");
            });
        }
    });
}
// Block navbar links
document.querySelectorAll(".navbar-nav .nav-link").forEach(link => {
    const href = link.getAttribute("href");
    if (!loggedUser && (href === "todo.html" || href === "expenses.html")) {
        link.addEventListener("click", (e) => {
            e.preventDefault();
            alert("You must log in to access this page.");
        });
    }
});
