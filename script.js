const bouton = document.querySelector("#bouton");
const message = document.querySelector("#message");

bouton.addEventListener("click", function () {
    message.textContent = "Tu peux me contacter bientôt !";});

    const boutonTheme = document.querySelector("#theme");

    boutonTheme.addEventListener("click", function () {
      document.body.classList.toggle("sombre");
    
      if (document.body.classList.contains("sombre")) {
        boutonTheme.textContent = "Activer le mode clair";
      } else {
        boutonTheme.textContent = "Activer le mode sombre";
      }
    });