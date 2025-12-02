const elements = [];
const button = document.querySelector("#addItemBtn");
const liste = document.querySelector("#liste");

button.addEventListener("click", function () {
    const nouveauTexte = "Elément " + (elements.length + 1);
    elements.push(nouveauTexte);

    const li = document.createElement("li");
    li.textContent = nouveauTexte;

    liste.appendChild(li);
});




