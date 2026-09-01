const chatBox = document.getElementById("chat-box");
const userInput = document.getElementById("user-input");
const sendBtn = document.getElementById("send-btn");
const typingIndicator = document.getElementById("typing-indicator");

const BACKEND_URL = "http://127.0.0.1:5000/chat";

function addMessage(text, sender) {
    const message = document.createElement("div");
    message.classList.add("message", sender === "user" ? "user-message" : "bot-message");
    message.textContent = text;
    chatBox.appendChild(message);
    chatBox.scrollTop = chatBox.scrollHeight;
}

async function sendMessage() {
    const text = userInput.value.trim();
    if (!text) return;

    addMessage(text, "user");
    userInput.value = "";
    typingIndicator.style.display = "block";

    try {
        const response = await fetch(BACKEND_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ message: text })
        });

        const data = await response.json();

        setTimeout(() => {
            typingIndicator.style.display = "none";
            addMessage(data.reply, "bot");
        }, 600);

    } catch (error) {
        typingIndicator.style.display = "none";
        addMessage("Oops! Cannot connect to server. Make sure backend is running.", "bot");
    }
}

sendBtn.addEventListener("click", sendMessage);

userInput.addEventListener("keypress", function(e) {
    if (e.key === "Enter") {
        sendMessage();
    }
});