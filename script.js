const chatBox = document.getElementById("chatBox");

function appendMessage(sender, message) {
    const msg = document.createElement("div");
    msg.innerHTML = `<strong>${sender}:</strong> ${message}`;
    msg.style.marginBottom = "10px";
    chatBox.appendChild(msg);
    chatBox.scrollTop = chatBox.scrollHeight;
}

async function sendMessage() {
    const input = document.getElementById("userInput");
    const userText = input.value.trim();

    if (!userText) return;

    appendMessage("You", userText);
    input.value = "";

    // ⚠️ Replace this with your backend API endpoint
    try {
        const response = await fetch("https://your-backend-api.com/ai", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ message: userText })
        });

        const data = await response.json();
        appendMessage("AI", data.reply);

    } catch (error) {
        appendMessage("AI", "Error connecting to AI service.");
    }
}
