const input = document.querySelector("#taskInput");
const addBtn = document.querySelector("#addTaskBtn");
const list = document.querySelector("#taskList");



addBtn.addEventListener("click", function () {
    const text = input.value.trim();

    if (text === "") return;

    const li = document.createElement("li");
    li.textContent = text;

    const supprBtn = document.createElement("button");
    supprBtn.textContent = "Supprimer";
    supprBtn.style.marginLeft = "10px";


    li.appendChild(supprBtn);
    list.appendChild(li);

    input.value = "";

    supprBtn.addEventListener("click", function () {
        li.remove();
    });
});





