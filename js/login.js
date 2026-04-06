const loginForm = document.getElementById("loginForm");
const loginError = document.getElementById("loginError");

loginForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value;

    const savedUser = JSON.parse(localStorage.getItem("userAccount"));

    if (!savedUser) {
        loginError.textContent = "Aucun compte n'existe. Veuillez vous inscrire.";
        return;
    }

    if (email === savedUser.email && password === savedUser.password) {
        //Ajouter le nom quand le'utilisateur connecte 
        localStorage.setItem("loggedUser", savedUser.fullname);

        window.location.href = "../html/index.html";
    } else {
        loginError.textContent = "Email ou mot de passe incorrect.";
    }
});
