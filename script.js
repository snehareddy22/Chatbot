const chatbox = document.getElementById("chatbox");
const input = document.getElementById("inputBox");
const sendBtn = document.getElementById("sendBtn");

function addMessage(text, sender) {
  let div = document.createElement("div");
  div.classList.add("msg", sender);
  div.innerText = text;
  chatbox.appendChild(div);
  chatbox.scrollTop = chatbox.scrollHeight;
}

sendBtn.addEventListener("click", async () => {
  const message = input.value.trim();
  if (!message) return;

  addMessage(message, "you");
  input.value = "";

  let response = await fetch("http://localhost:8000/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message })
  });

  let data = await response.json();
  addMessage(data.reply, "ai");
});

input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") sendBtn.click();
});
