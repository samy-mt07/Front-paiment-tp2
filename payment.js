


const messagesDiv = document.getElementById("messages");
const form = document.getElementById("payment-form");
const submitButton = document.getElementById("submit-button");
const amountInput = document.getElementById("amount");
const emailInput = document.getElementById("email");



function logMessage(text) {
    console.log(text);
    messagesDiv.textContent = text;
}

// PHASE 1 : 
    //  Le navigateur charge index.html
    logMessage("Étape 1 : index.html est chargé.");

    //  stripe.js est telecharger depuis les serveurs stripe
    logMessage("Étape 2 : Stripe.js est disponible.");

    // initialiser stripe (ici cle public pk)
    const stripe = Stripe("pk_test_XXXXXXX");

    // stripe Elements cree les champs securiter de carte
    const elements = stripe.elements();
    const cardElement = elements.create("card");

    // les champs sont monter dans la page
    cardElement.mount("#card-element");
    logMessage(
        "tape 4 : Le champ de carte  est monté dans la page."
    );

    // etape 5 : Le systeme attend l'utilisateur......
    logMessage("Étape 5 : En attente des informations de l'utilisateur...");

    // PHASE 2 : UTILISATEUR REMPLIT 

    // on ecoute les changements sur les inputs si on veut surveiller
    amountInput.addEventListener("input", () => {
        // etape 6 : L'utilisateur tape un montant
        console.log("Étape 6 : Montant saisi :", amountInput.value);
    });

    emailInput.addEventListener("input", () => {
        // etape 7 utilisateur tape un email
        console.log("Étape 7 : Email saisi :", emailInput.value);
    });

    cardElement.on("change", (event) => {
        // etape 8–9 : L'utilisateur tape la carte, Stripe valide en temps reel
        if (event.error) {
            logMessage("Erreur carte : " + event.error.message);
        } else {
            console.log("Étape 8/9 : Carte saisie, Stripe valide en temps réel.");
        }
    });

    // validation du formulaire
    form.addEventListener("submit", (event) => {
        // etape 10 : utilisateur clique sur "Pay $10.00"
       
        event.preventDefault(); // On empche envoi 

        const amount = Number(amountInput.value);
        const email = emailInput.value;

        console.log("Étape 10 : Bouton Pay cliqué.");
        console.log("Montant :", amount, "Email :", email);

        logMessage(
            "Étape 10 : form.submit() déclenché. (PHASE 3 = appel backend viendra ensuite)"
        );

        // ICI PHASE 3, 
        // - l'appel fetch() vers ton backend /api/payments/process
        // - la récupération du clientSecret
        // - stripe.confirmCardPayment(...)
    });
});
