// Exo 2 : Créer et Ajouter un élément HTML

const conteneur = document.querySelector("#conteneur");

const ul = document.createElement("ul");

conteneur.appendChild(ul);

const taches = [
    "apprendre Javascript",
    "Pratiquer la manipulation du DOM",
    "Créer des projets simples"
];

taches.forEach((texte) => {
    const li = document.createElement("li");
    li.textContent = texte;
    ul.appendChild(li);
});