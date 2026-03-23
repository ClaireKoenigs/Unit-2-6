const socket = io("http://localhost:8081");

let input = document.querySelector("#inputID");
let button = document.querySelector("#inputButton");
let chat = document.querySelector("#chat");

button.addEventListener('click', () => {
    let message = input.value;
    socket.emit("message", (message));
    input.value = "";
});

socket.on("message", (message) => {
    let p = document.createElement("p");
    p.textContent = message;
    chat.appendChild(p);
});