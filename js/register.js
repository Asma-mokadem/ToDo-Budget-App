const form = document.getElementById("registerForm");
const error = document.getElementById("regError");
form.addEventListener("submit", (e) => {
    e.preventDefault();
    const fullname = document.getElementById("fullname").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const confirm = document.getElementById("confirmPassword").value;
    // Vérification des champs
    if (!fullname || !email || !password || !confirm) {
        error.textContent = "Veuillez remplir tous les champs.";
        return;
     }
    // Email valide 
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regex.test(email)) {
        error.textContent = "Veuillez entrer un email valide.";
        return;
    }
    // Mot de passe long
    if (password.length < 8) {
        error.textContent = "Le mot de passe doit contenir au moins 8 caractères.";
        return;
    }
    // Confirmation
    if (password !== confirm) {
        error.textContent = "Les mots de passe ne correspondent pas.";
        return;
    }
    // Sauvegarde locale
    const user = {
        fullname: fullname,
        email: email,
        password: password
    };
    localStorage.setItem("userAccount", JSON.stringify(user));
    alert("Compte créé avec succès !");
    window.location.href = "../html/login.html";
});
