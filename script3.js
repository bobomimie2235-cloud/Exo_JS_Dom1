const button = document.querySelector("#deleteBtn");
const liste = document.querySelector("#articles");

button.addEventListener(`click`, () => 
liste.removeChild(liste.lastElementChild));



