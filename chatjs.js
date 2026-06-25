const socket = io();

const messageInput = document.getElementById("messageInput");
const sendBtn = document.getElementById("sendBtn");
const messages = document.getElementById("messages");
const usernameInput = document.getElementById("username");

sendBtn.addEventListener("click", sendMessage);

messageInput.addEventListener("keypress", function(e){
    if(e.key === "Enter"){
        sendMessage();
    }
});

function sendMessage(){

    const message = messageInput.value.trim();

    let username = usernameInput.value.trim();

    if(username === ""){
        username = "Guest";
    }

    if(message === "") return;

    socket.emit("chat message",{
        username,
        message,
        time:new Date().toLocaleTimeString([],{
            hour:"2-digit",
            minute:"2-digit"
        })
    });

    messageInput.value = "";
}

socket.on("chat message",(data)=>{

    const div = document.createElement("div");

    div.classList.add("message");

    div.innerHTML = `
        <strong>${data.username}</strong><br>
        ${data.message}
        <span class="time">${data.time}</span>
    `;

    messages.appendChild(div);

    messages.scrollTop = messages.scrollHeight;
});