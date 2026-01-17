// Elementlar
const chatbotToggle = document.getElementById("chatbot-toggle");
const chatbotBox = document.getElementById("chatbot");
const chatbotClose = document.getElementById("chatbot-close");
const chatbotMessages = document.getElementById("chatbot-messages");
const chatbotInput = document.getElementById("chatbot-input");
const chatbotSend = document.getElementById("chatbot-send");

// Chat oynasini ochish / yopish
chatbotToggle.addEventListener("click", () => {
  chatbotBox.classList.add("active");
});

chatbotClose.addEventListener("click", () => {
  chatbotBox.classList.remove("active");
});

// Xabar yuborish funksiyasi
function sendMessage() {
  const text = chatbotInput.value.trim();
  if (!text) return;

  // Foydalanuvchi xabari
  const userMsg = document.createElement("div");
  userMsg.className = "chat-message user";
  userMsg.textContent = text;
  chatbotMessages.appendChild(userMsg);

  chatbotInput.value = "";
  chatbotMessages.scrollTop = chatbotMessages.scrollHeight;

  // Typing animatsiyasi
  const typingMsg = document.createElement("div");
  typingMsg.className = "chat-message bot typing";
  typingMsg.innerHTML = `<span class="dot"></span><span class="dot"></span><span class="dot"></span>`;
  chatbotMessages.appendChild(typingMsg);
  chatbotMessages.scrollTop = chatbotMessages.scrollHeight;

  // Bot javobi
  setTimeout(() => {
    typingMsg.remove(); // typingni olib tashlash

    const botMsg = document.createElement("div");
    botMsg.className = "chat-message bot";
    botMsg.textContent = getBotReply(text);
    chatbotMessages.appendChild(botMsg);
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
  }, 1200);
}

// Yuborish tugmasi
chatbotSend.addEventListener("click", sendMessage);

// Enter tugmasi
chatbotInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") sendMessage();
});

// Oddiy bot javoblari
function getBotReply(text) {
  const msg = text.toLowerCase();

  if (msg.includes("parol"))
    return "Parolingizni tiklash uchun profilingizga kirib, 'Parolni unutdim' bo‘limini tanlang.";
  if (msg.includes("sayt ishlamayapti"))
    return "Iltimos, sahifani yangilang yoki birozdan so‘ng urinib ko‘ring.";
  if (msg.includes("admin"))
    return "Admin bilan bog‘lanish uchun: admin@maktabtv.uz ga yozing.";
  if (msg.includes("salom")) return "Salom! Sizga qanday yordam bera olaman?";
  if (msg.includes("rahmat")) return "Marhamat 😊";
  if (msg.includes("yordam")) return "Qaysi bo‘lim bo‘yicha yordam kerak?";

  return "Kechirasiz, hozircha bu savolga javob bera olmayman.";
}

// === TEZKOR TUGMALAR ===
const quickBtns = document.querySelectorAll(
  "#chatbot-quick-replies .quick-btn"
);

quickBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const text = btn.textContent.trim(); // Tugma matni
    chatbotInput.value = text; // Inputga yozish
    sendMessage(); // Avtomatik yuborish
  });
});
/* ===== End of chatbot.js ===== */