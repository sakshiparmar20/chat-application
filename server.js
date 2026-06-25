const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const path = require("path");

const app = express();

const server = http.createServer(app);

const io = new Server(server);

app.use(express.static(__dirname));

app.get("/",(req,res)=>{
    res.sendFile(path.join(__dirname,"index.html"));
});

io.on("connection",(socket)=>{

    console.log("User Connected");

    socket.on("chat message",(data)=>{
        io.emit("chat message",data);
    });

    socket.on("disconnect",()=>{
        console.log("User Disconnected");
    });

});

server.listen(3000,()=>{
    console.log("Server Running: http://localhost:3000");
});