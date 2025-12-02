const userlist = document.querySelector("#userList")

const users = [
    { name: "Alice", age: 25 },
    { name: "Bob", age: 30 },
    { name: "Charlie", age: 35 }
];

for (const user of users) {
    const li = document.createElement("li");
    li.textContent = `Nom : ${user.name}, Age : ${user.age}`;
    userlist.appendChild(li);
};