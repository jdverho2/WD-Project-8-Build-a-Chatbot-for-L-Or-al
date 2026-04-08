const WORKER_URL = "https://REPLACE-WITH-YOUR-WORKER-URL.workers.dev";

const sendBtn = document.getElementById("sendBtn");
const userInput = document.getElementById("userInput");
const chatMessages = document.getElementById("chatMessages");
const latestQuestion = document.getElementById("latestQuestion");

const conversationHistory = [
  {
    role: "system",
    content:
      "You are a helpful L'Oréal beauty assistant. Only answer questions related to L'Oréal products, skincare, makeup, haircare, fragrances, beauty routines, and closely related beauty recommendations. If a question is unrelated, politely refuse and redirect the user back to L'Oréal beauty topics. Keep answers helpful, friendly, and clear."
  }
];

function addMessage(role, text) {
  const wrapper = document.createElement("div");
  wrapper.className = `message ${role}`;

  const bubble = document.createElement("div");
  bubble.className = "bubble";
  bubble.textContent = text;

  wrapper.appendChild(bubble);
  chatMessages.appendChild(wrapper);
  chatMessages.scrollTop = chatMessages.scrollHeight;

  return wrapper;
}

function addTypingMessage() {
  const wrapper = document.createElement("div");
  wrapper.className = "message assistant";

  const bubble = document.createElement("div");
  bubble.className = "bubble typing";
  bubble.textContent = "Thinking...";

  wrapper.appendChild(bubble);
  chatMessages.appendChild(wrapper);
  chatMessages.scrollTop = chatMessages.scrollHeight;

  return wrapper;
}

async function sendMessage() {
  const message = userInput.value.trim();

  if (!message) return;

  if (WORKER_URL.includes("REPLACE-WITH-YOUR-WORKER-URL")) {
    alert("You still need to paste your Cloudflare Worker URL into script.js.");
    return;
  }

  latestQuestion.textContent = message;
  addMessage("user", message);

  conversationHistory.push({
    role: "user",
    content: message
  });

  userInput.value = "";
  const typingEl = addTypingMessage();

  try {
    const response = await fetch(WORKER_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        messages: conversationHistory
      })
    });

    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    const data = await response.json();
    const reply =
      data.reply || "Sorry, I ran into an issue and could not generate a response.";

    typingEl.remove();
    addMessage("assistant", reply);

    conversationHistory.push({
      role: "assistant",
      content: reply
    });
  } catch (error) {
    typingEl.remove();
    addMessage(
      "assistant",
      "Sorry, something went wrong while connecting to the beauty assistant. Please try again."
    );
    console.error(error);
  }
}

sendBtn.addEventListener("click", sendMessage);

userInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    sendMessage();
  }
});
