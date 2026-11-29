const produits = [
    {
        id: 1,
        nom: "Foulard élégant",
        prix: 25,
        image: "images/produit1.jpg",
        description: "Un foulard élégant pour compléter votre tenue.",
        caracteristiques: [
        "Couleur : Bordeaux",
        "Matière : satin doux",
        "Dimensions: 180 * 70 cm",
        "Style : Chic et féminin"]
    },
    {
        id: 2,
        nom: "Foulard fleuri",
        prix: 30,
        image: "images/produit2.jpg",
        description: "Un foulard fleuri avec un joli motif.",
        caracteristiques: [
        "Couleur : Motif floraux",
        "Matière : tissu léger",
        "Dimensions: 180 * 70 cm",
        "Style : romantique"
    ]
    },
    {
        id: 3,
        nom: "Ceinture classique",
        prix: 35,
        image: "images/produit3.jpg",
        description: "Une ceinture classique et élégante.",caracteristiques: [
        "Couleur : Noir",
        "Matière : Cuir synthétique",
        "Longueur : 110 cm",
        "Fermeture : Boucle métallique",
        "Style : Classique",
    ]
    },
    {
        id: 4,
        nom: "Ceinture moderne",
        prix: 40,
        image: "images/produit4.jpg",
        description: "Une ceinture moderne pour toutes les occasions.",
        caracteristiques: [
        "Couleur : Rose nude",
        "Matière : Cuir synthétique ",
        "Fermeture : Boucle métallique",
        "Style :tendance"
    ]
    },
    {
        id: 5,
        nom: "Chapeau élégant",
        prix: 45,
        image: "images/produit5.jpg",
        description: "Un chapeau élégant pour votre style.",
        caracteristiques: [
        "Couleur : beige",
        "Matière : Paille",
        "Taille : Ajustable",
        "Style : elegant",
        "Utilisation : Protection solaire",
    ]
    },
    {
        id: 6,
        nom: "Chapeau moderne",
        prix: 50,
        image: "images/produit6.jpg",
        description: "Un chapeau moderne et tendance.",caracteristiques: [
        "Couleur : Noir",
        "Matière : Tissu doux",
        "Taille : Standard",
        "Style : contemporain"
    ]
    },
    {
        id: 7,
        nom: "Pince à cheveux",
        prix: 15,
        image: "images/produit7.jpg",
        description: "Une jolie pince pour vos cheveux.",caracteristiques: [
        "Couleur : leopars",
        "Matière : accessoire résistant",
        "Taille : fixation pratique",
        "Style : élégant"
    ]
    },
    {
        id: 8,
        nom: "Bandeau cheveux",
        prix: 20,
        image: "images/produit8.jpg",
        description: "Un bandeau confortable et élégant.",
        caracteristiques: [
        "Couleur : Bordeaux",
        "Matière : Tissu doux",
        "Taille : extensible",
        "Style : Chic et féminin"
    ]
    },
    {
        id: 9,
        nom: "gant long",
        prix: 35,
        image: "images/produit10.jpg",
        description: "un gant long pour protéger ses mains de la froid de l'hiver.",
        caracteristiques: [
        "Couleur : Bordeaux",
        "Matière : cuir",
        "Longueur : Court",
        "Taille : Standard",
        "Style : Chic et féminin"
    ]
          

    },
    {
        id: 10,
        nom: "gant courte",
        prix: 40,
        image: "images/produit9.webp",
        description: "un gant courte est plus chic.",
        caracteristiques: [
        "Couleur : Bordeaux et noir",
        "Matière : Tissu doux",
        "Longueur : Court",
        "Taille : Standard",
        "Style : Chic et féminin"]

    }
];
let panier = JSON.parse(localStorage.getItem("panier")) || [];

console.log(produits);
// Vérifier si on est sur la page produit.html
const pageDetail = window.location.pathname.endsWith("produit.html");

if (pageDetail) {

    // Récupérer l'identifiant
    const parametres = new URLSearchParams(window.location.search);
    const idProduit = Number(parametres.get("id"));

    // Rechercher le produit
    const produit = produits.find(p => p.id === idProduit);

    if (produit) {

    document.getElementById("nom-produit").textContent = produit.nom;

    document.getElementById("prix-produit").textContent =
        "Prix : " + produit.prix + " DT";

    document.getElementById("description-produit").textContent =
        produit.description;

    document.getElementById("image-produit").src = produit.image;
    document.getElementById("image-produit").alt = produit.nom;

    const liste = document.getElementById("caracteristiques");
    liste.innerHTML = "";

    produit.caracteristiques.forEach(caracteristique => {
        const li = document.createElement("li");
        li.textContent = caracteristique;
        liste.appendChild(li);
    });

} else {
    document.querySelector("main").textContent = "Produit introuvable.";
}


}
// Ajouter un produit au panier
// Fonction pour ajouter un produit au panier
function ajouterProduit(produit, quantite) {

    const articleExistant = panier.find(p => p.id === produit.id);

    if (articleExistant) {
        articleExistant.quantite += quantite;
    } else {
        panier.push({
            id: produit.id,
            nom: produit.nom,
            prix: produit.prix,
            image: produit.image,
            quantite: quantite
        });
    }

    localStorage.setItem("panier", JSON.stringify(panier));

    alert("Produit ajouté au panier !");
}

// Boutons de la fiche détaillée
const boutonAjouter = document.getElementById("ajouter-panier");

if (boutonAjouter) {
    boutonAjouter.addEventListener("click", function () {

        const parametres = new URLSearchParams(window.location.search);
        const idProduit = Number(parametres.get("id"));
        const produit = produits.find(p => p.id === idProduit);

        const quantite = Number(document.getElementById("quantite").value);

        if (!produit || !Number.isInteger(quantite) || quantite < 1) {
            alert("Veuillez choisir une quantité valide.");
            return;
        }

        ajouterProduit(produit, quantite);
    });
}

// Boutons de la page catalogue
const boutonsCatalogue = document.querySelectorAll(".produit button");

boutonsCatalogue.forEach(bouton => {

    bouton.addEventListener("click", function () {

        const id = Number(this.dataset.id);
        const produit = produits.find(p => p.id === id);

        if (produit) {
            ajouterProduit(produit, 1);
        }

    });

});
// Afficher les produits dans la page panier
const contenuPanier = document.getElementById("contenu-panier");

if (contenuPanier) {
    contenuPanier.innerHTML = "";

    if (panier.length === 0) {
        contenuPanier.innerHTML = "<p>Votre panier est vide.</p>";
    } else {
        panier.forEach(produit => {
            const article = document.createElement("div");

            article.innerHTML = `
                <h3>${produit.nom}</h3>
                <p>Prix : ${produit.prix} DT</p>
                <p>Quantité : ${produit.quantite}</p>
                <p>Sous-total : ${produit.prix * produit.quantite} DT</p>

                <button class="retirer-un" data-id="${produit.id}">
                    réduire la quantité
                </button>

                <button class="supprimer" data-id="${produit.id}">
                    Supprimer
                </button>
                <hr>
            `;

            contenuPanier.appendChild(article);
        });
    }

    const total = panier.reduce(
        (somme, produit) => somme + produit.prix * produit.quantite,
        0
    );

    document.getElementById("total-panier").textContent =
        "Total : " + total + " DT";
}
// Retirer un seul exemplaire
document.querySelectorAll(".retirer-un").forEach(bouton => {
    bouton.addEventListener("click", function () {
        const id = Number(this.dataset.id);

        const produit = panier.find(p => p.id === id);

        if (produit) {
            produit.quantite--;

            if (produit.quantite === 0) {
                panier = panier.filter(p => p.id !== id);
            }

            localStorage.setItem("panier", JSON.stringify(panier));
            location.reload();
        }
    });
});

// Supprimer complètement un produit
document.querySelectorAll(".supprimer").forEach(bouton => {
    bouton.addEventListener("click", function () {
        const id = Number(this.dataset.id);

        panier = panier.filter(p => p.id !== id);

        localStorage.setItem("panier", JSON.stringify(panier));
        location.reload();
    });
});

// ======================================
// FORMULAIRE DE COMMANDE
// ======================================

// Expression pour vérifier le nom et le prénom
const expressionNom = /^[A-Za-zÀ-ÿ' -]+$/;

// Récupération des champs
const champNom = document.getElementById("nom");
const champPrenom = document.getElementById("prenom");

// Vérification du nom pendant la saisie
if (champNom) {
    champNom.addEventListener("input", function () {
        const valeur = champNom.value.trim();
        const erreur = document.getElementById("erreur-nom");

        if (valeur === "") {
            erreur.textContent = "Le nom est obligatoire.";
            erreur.style.color = "red";
        } else if (!expressionNom.test(valeur)) {
            erreur.textContent = "Le nom doit contenir uniquement des lettres.";
            erreur.style.color = "red";
        } else {
            erreur.textContent = "Nom valide !";
            erreur.style.color = "green";
        }
    });
}

// Vérification du prénom pendant la saisie
if (champPrenom) {
    champPrenom.addEventListener("input", function () {
        const valeur = champPrenom.value.trim();
        const erreur = document.getElementById("erreur-prenom");

        if (valeur === "") {
            erreur.textContent = "Le prénom est obligatoire.";
            erreur.style.color = "red";
        } else if (!expressionNom.test(valeur)) {
            erreur.textContent = "Le prénom doit contenir uniquement des lettres.";
            erreur.style.color = "red";
        } else {
            erreur.textContent = "Prénom valide !";
            erreur.style.color = "green";
        }
    });
}

// Récupération du formulaire
const formulaire = document.getElementById("form-commande");

if (formulaire) {

    formulaire.addEventListener("submit", function (event) {

        // Empêcher le rechargement de la page
        event.preventDefault();

        // Récupération des valeurs
        const nom = document.getElementById("nom").value.trim();
        const prenom = document.getElementById("prenom").value.trim();
        const telephone = document.getElementById("telephone").value.trim();
        const email = document.getElementById("email").value.trim();
        const gouvernorat = document.getElementById("gouvernorat").value;
        const ville = document.getElementById("ville").value.trim();
        const adresse = document.getElementById("adresse").value.trim();

        // Vérification du nom
        if (!expressionNom.test(nom)) {
            alert("Veuillez saisir un nom valide.");
            return;
        }

        // Vérification du prénom
        if (!expressionNom.test(prenom)) {
            alert("Veuillez saisir un prénom valide.");
            return;
        }

        // Vérification du téléphone
        const expressionTelephone = /^[0-9]{8}$/;

        if (!expressionTelephone.test(telephone)) {
            alert("Le téléphone doit contenir exactement 8 chiffres.");
            return;
        }

        // Vérification de l'adresse Gmail
        const expressionEmail = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;

        if (!expressionEmail.test(email)) {
            alert("Veuillez saisir une adresse Gmail valide.");
            return;
        }

        // Vérification du gouvernorat
        if (gouvernorat === "") {
            alert("Veuillez choisir un gouvernorat.");
            return;
        }

        // Vérification de la ville
        if (ville === "") {
            alert("Veuillez saisir votre ville.");
            return;
        }

        // Vérification de l'adresse
        if (adresse === "") {
            alert("Veuillez saisir votre adresse.");
            return;
        }

        // Vérification du panier
        if (panier.length === 0) {
            alert("Votre panier est vide !");
            return;
        }

        // Calcul du total
        const total = panier.reduce(function (somme, produit) {
            return somme + produit.prix * produit.quantite;
        }, 0);

        // Création de la commande
        const commande = {
            nom: nom,
            prenom: prenom,
            telephone: telephone,
            email: email,
            gouvernorat: gouvernorat,
            ville: ville,
            adresse: adresse,

            produits: panier.map(function (produit) {
                return {
                    id: produit.id,
                    nom: produit.nom,
                    prix: produit.prix,
                    quantite: produit.quantite
                };
            }),

            total: total,
            date: new Date().toLocaleString()
        };

        // Enregistrement de la commande
        localStorage.setItem("commande", JSON.stringify(commande));

        // Affichage du message de confirmation
        const message = document.getElementById("message-commande");

        message.textContent =
            "Merci " + prenom + " " + nom +
            " ! Votre commande a été enregistrée avec succès.";

        message.style.color = "green";

        // Vider le panier après la commande
        panier = [];

        localStorage.setItem("panier", JSON.stringify(panier));

        // Réinitialiser le formulaire
        formulaire.reset();
    });
}


