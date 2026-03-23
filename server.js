import { Server } from "socket.io";
const room = 8081;
const io = new Server(room, {cors: {
    origin: 'null',
    methods: ["GET", "POST"]
}});

io.on("connection", (socket) => {
    console.log("connexted");
    socket.on("message", (message) => {
        console.log(message);
        io.emit("message", message);
    });
})