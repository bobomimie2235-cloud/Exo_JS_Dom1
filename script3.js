const button = document.querySelector("#deleteBtn");
const liste = document.querySelector("#articles");

button.addEventListener(`click`, () => {
    if (liste.lastElementChild) {
        liste.removeChild(liste.lastElementChild)
    }
});



