 5/* ===== app.js — Maktab TV demo full script ===== */

/* ---------- STORAGE HELPERS ---------- */
function getUsers() {
  return JSON.parse(localStorage.getItem("users") || "{}");
}
function setUsers(u) {
  localStorage.setItem("users", JSON.stringify(u));
}
function getCurrentUser() {
  return JSON.parse(localStorage.getItem("currentUser") || "null");
}
function setCurrentUser(u) {
  localStorage.setItem("currentUser", JSON.stringify(u));
}
function logout() {
  localStorage.removeItem("currentUser");
  window.location.href = "index.html";
}

/* ---------- SEED DEFAULT ACCOUNTS (one-time) ---------- */
(function seed() {
  const users = getUsers();
  if (!users._seed_done) {
    users["owner@noreply"] = {
      username: "Nurmuhammad",
      email: "owner@noreply",
      password: "12345",
      role: "owner",
      points: 0,
    };
    users["sardor@noreply"] = {
      username: "sardor",
      email: "sardor@noreply",
      password: "12345",
      role: "sardor",
      points: 0,
    };
    users["foydalanuvchi@noreply"] = {
      username: "foydalanuvchi",
      email: "foydalanuvchi@noreply",
      password: "12345",
      role: "user",
      points: 0,
    };
    users._seed_done = true;
    setUsers(users);
  }
})();

/* ---------- STORES ---------- */
function getStore(key) {
  return JSON.parse(localStorage.getItem(key) || "[]");
}
function setStore(key, val) {
  localStorage.setItem(key, JSON.stringify(val));
}

/* ---------- GLOBALS ---------- */
let users = getUsers();
let currentUser = getCurrentUser();
let videos = getStore("videos");
let news = getStore("news");
let books = getStore("books");
let achievements = getStore("achievements");

/* ---------- UTIL ---------- */
function escapeHtml(s) {
  if (s === undefined || s === null) return "";
  return String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
function updateYear() {
  const el = document.getElementById("year");
  if (el) el.textContent = new Date().getFullYear();
}
function updateNavProfileTitle() {
  const el = document.getElementById("navProfile");
  if (el && currentUser) el.title = currentUser.username;
}

/* ---------- LOADER (one-time show) ---------- */
document.addEventListener("DOMContentLoaded", () => {
  const loader = document.getElementById("loader");
  const shown = sessionStorage.getItem("loader_shown");
  if (!shown) {
    // show loader for 900ms then hide
    setTimeout(() => {
      loader.classList.add("hidden");
      sessionStorage.setItem("loader_shown", "1");
    }, 900);
    setTimeout(() => {
      loader.style.display = "none";
    }, 1300);
  } else {
    loader.style.display = "none";
  }
});

/* ---------- TYPING ANIMATION (hero) ---------- */
const typingPhrases = [
  "Maktab hayoti bir joyda.",
  "Videolar, yangiliklar, kutubxona.",
  "MENTARO IMKONYATLAR MAKONI.",
];
let typingIndex = 0,
  charIndex = 0,
  typingEl;
function startTyping() {
  typingEl = document.getElementById("typing");
  if (!typingEl) return;
  function typeLoop() {
    const phrase = typingPhrases[typingIndex];
    if (charIndex <= phrase.length) {
      typingEl.textContent = phrase.slice(0, charIndex);
      charIndex++;
      setTimeout(typeLoop, 60);
    } else {
      setTimeout(() => {
        charIndex = 0;
        typingIndex = (typingIndex + 1) % typingPhrases.length;
        setTimeout(typeLoop, 600);
      }, 1200);
    }
  }
  typeLoop();
}
document.addEventListener("DOMContentLoaded", startTyping);

/* ---------- TICKER DEMO ---------- */
document.addEventListener("DOMContentLoaded", () => {
  const ticker = document.getElementById("ticker");
  if (!ticker) return;
  let dots = 0;
  setInterval(() => {
    ticker.textContent =
      "Demo e'lon: Maktab TV ishga tushdi" + ".".repeat(dots % 4);
    dots++;
  }, 1200);
});

/* ---------- CHAT BOT (simple demo) ---------- */
document.addEventListener("DOMContentLoaded", () => {
  const chatBtn = document.getElementById("chatBtn");
  const chatBox = document.getElementById("chatBox");
  const closeChat = document.getElementById("closeChat");
  const chatForm = document.getElementById("chatForm");
  const chatBody = document.getElementById("chatBody");

  if (chatBtn) {
    chatBtn.addEventListener("click", () => {
      chatBox.classList.toggle("hidden");
    });
  }
  if (closeChat)
    closeChat.addEventListener("click", () => {
      chatBox.classList.add("hidden");
    });

  if (chatForm) {
    chatForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = document.getElementById("chatInput");
      const text = input.value.trim();
      if (!text) return;
      const userMsg = document.createElement("div");
      userMsg.className = "user-msg";
      userMsg.textContent = text;
      chatBody.appendChild(userMsg);
      chatBody.scrollTop = chatBody.scrollHeight;
      input.value = "";
      // bot reply (very simple rules)
      setTimeout(() => {
        const bot = document.createElement("div");
        bot.className = "bot-msg";
        if (/salom|assalomu alaykum/i.test(text))
          bot.textContent = "Va alaykum assalom! Qanday yordam bera olaman?";
        else if (/video|yangilik|kutubxona/i.test(text))
          bot.textContent =
            "Videolar, yangiliklar yoki kutubxona bo'limiga o'ting — yordam kerak bo'lsa so'rang.";
        else
          bot.textContent =
            "Ajoyib savol! Hozir bu demo bot, batafsil yordam uchun admin bilan bog'laning.";
        chatBody.appendChild(bot);
        chatBody.scrollTop = chatBody.scrollHeight;
      }, 700);
    });
  }
});

/* ---------- NAV & AUTH UI ---------- */
function initAuthUI() {
  users = getUsers();
  currentUser = getCurrentUser();
  updateYear();
  updateNavProfileTitle();
}
initAuthUI();

/* ---------- REGISTER FORM (register.html) ---------- */
const registerForm = document.getElementById("registerForm");
if (registerForm) {
  registerForm.addEventListener("submit", (e) => {
    e.preventDefault();
    users = getUsers();
    const name = document.getElementById("regName").value.trim();
    const email = document
      .getElementById("regEmail")
      .value.trim()
      .toLowerCase();
    const pass = document.getElementById("regPass").value;
    const pass2 = document.getElementById("regPass2").value;
    if (!name || !email || !pass) {
      alert("Iltimos barcha maydonlarni to‘ldiring");
      return;
    }
    if (pass !== pass2) {
      alert("Parollar mos emas");
      return;
    }
    if (users[email]) {
      alert("Bu email bilan ro‘yxatdan o‘tgan");
      return;
    }
    users[email] = {
      username: name,
      email: email,
      password: pass,
      role: "user",
      points: 0,
    };
    setUsers(users);
    alert(
      "Ro‘yxatdan o‘tish muvaffaqiyatli. Kirish sahifasiga yo‘naltirilmoqda."
    );
    window.location.href = "login.html";
  });
}

/* ---------- LOGIN FORM (login.html) ---------- */
const loginFormPage =
  document.getElementById("loginFormPage") ||
  document.getElementById("loginForm");
if (loginFormPage) {
  loginFormPage.addEventListener("submit", (e) => {
    e.preventDefault();
    users = getUsers();
    const id = (
      document.getElementById("loginUser") ||
      document.getElementById("loginUser")
    ).value.trim();
    const pass = (
      document.getElementById("loginPass") ||
      document.getElementById("loginPass")
    ).value;
    if (!id || !pass) {
      alert("Maydonlarni to‘ldiring");
      return;
    }
    // try email
    let user = users[id.toLowerCase()];
    if (!user) {
      for (const k in users) {
        if (k === "_seed_done") continue;
        if (
          users[k].username &&
          users[k].username.toLowerCase() === id.toLowerCase()
        ) {
          user = users[k];
          break;
        }
      }
    }
    if (!user) {
      alert("Foydalanuvchi topilmadi");
      return;
    }
    if (user.password !== pass) {
      alert("Parol noto‘g‘ri");
      return;
    }
    const cur = {
      username: user.username,
      email: user.email,
      role: user.role,
      points: user.points || 0,
      password: user.password,
    };
    setCurrentUser(cur);
    updateNavProfileTitle();
    alert("Kirish muvaffaqiyatli!");
    window.location.href = "profile.html";
  });
}

/* ---------- PROFILE PAGE ---------- */
function renderProfile() {
  users = getUsers();
  currentUser = getCurrentUser();
  updateYear();
  updateNavProfileTitle();
  const loginBox = document.getElementById("loginBox");
  const profileBox = document.getElementById("profileBox");
  if (!profileBox) return;
  if (!currentUser) {
    if (loginBox) loginBox.classList.remove("hidden");
    profileBox.classList.add("hidden");
    return;
  }
  if (loginBox) loginBox.classList.add("hidden");
  profileBox.classList.remove("hidden");
  const u = users[currentUser.email] || currentUser;
  profileBox.innerHTML = `
    <div class="profile-info" style="display:flex;gap:16px;align-items:center">
      <i class="fas fa-user-circle" style="font-size:64px;color:var(--primary)"></i>
      <div>
        <h2>${escapeHtml(u.username)} <span class="badge">${escapeHtml(
    u.role
  )}</span></h2>
        <p>Email: ${escapeHtml(u.email || "—")}</p>
        <p>Ball: <strong>${u.points || 0}</strong></p>
      </div>
    </div>
    <div style="margin-top:12px;" class="card sec-box">
      <h3>Xavfsizlik</h3>
      <form id="passwordForm">
        <input id="oldPassword" type="password" placeholder="Eski parol" required />
        <input id="newPassword" type="password" placeholder="Yangi parol" required />
        <button class="btn primary" type="submit">Parolni almashtirish</button>
      </form>
      <h3 style="margin-top:12px">Profilni tahrirlash</h3>
      <form id="editForm">
        <input id="editName" type="text" value="${escapeHtml(
          u.username
        )}" required />
        <input id="editEmail" type="email" value="${escapeHtml(
          u.email || ""
        )}" />
        <div style="margin-top:8px;">
          <button class="btn" type="submit">Saqlash</button>
          <button class="btn outline" type="button" id="logoutBtn">Chiqish</button>
        </div>
      </form>
    </div>
  `;
  // password change
  const passwordForm = document.getElementById("passwordForm");
  passwordForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const oldP = document.getElementById("oldPassword").value;
    const newP = document.getElementById("newPassword").value;
    const users = getUsers();
    if (users[currentUser.email].password !== oldP) {
      alert("Eski parol noto‘g‘ri");
      return;
    }
    users[currentUser.email].password = newP;
    setUsers(users);
    currentUser.password = newP;
    setCurrentUser(currentUser);
    alert("Parol muvaffaqiyatli o‘zgartirildi");
    passwordForm.reset();
  });
  // edit profile
  const editForm = document.getElementById("editForm");
  editForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const newName = document.getElementById("editName").value.trim();
    const newEmail = document
      .getElementById("editEmail")
      .value.trim()
      .toLowerCase();
    if (!newName) return;
    const users = getUsers();
    const oldEmail = currentUser.email;
    const rec = users[oldEmail];
    if (!rec) {
      alert("Foydalanuvchi topilmadi");
      return;
    }
    if (newEmail && newEmail !== oldEmail && users[newEmail]) {
      alert("Bu email band");
      return;
    }
    delete users[oldEmail];
    const updated = { ...rec, username: newName, email: newEmail || oldEmail };
    users[newEmail || oldEmail] = updated;
    setUsers(users);
    currentUser.username = newName;
    currentUser.email = newEmail || oldEmail;
    setCurrentUser(currentUser);
    alert("Profil yangilandi");
    renderProfile();
  });
  document.getElementById("logoutBtn").addEventListener("click", () => {
    logout();
  });
}

/* ---------- VIDEOS ---------- */
function renderVideos() {
  videos = getStore("videos");
  const list = document.getElementById("videoList");
  const formBox = document.getElementById("videoFormBox");
  if (formBox)
    formBox.classList.toggle(
      "hidden",
      !(
        currentUser &&
        (currentUser.role === "sardor" || currentUser.role === "owner")
      )
    );
  if (!list) return;
  list.innerHTML = "";
  if (videos.length === 0) {
    list.innerHTML = `<div class="media-item"><p class="muted">Hozircha video yo‘q</p></div>`;
    return;
  }
  videos
    .slice()
    .reverse()
    .forEach((v, idx) => {
      const card = document.createElement("div");
      card.className = "media-item";
      card.innerHTML = `
      <h4>${escapeHtml(v.title)}</h4>
      <p class="muted">${escapeHtml(v.desc)}</p>
      <div style="margin-top:8px;">
        <a class="btn outline" href="${escapeHtml(
          v.link
        )}" target="_blank">Tomosha qilish</a>
        ${
          currentUser && currentUser.role === "owner"
            ? `<button class="btn danger" onclick="deleteVideo(${
                videos.length - 1 - idx
              })">Oʻchirish</button>`
            : ""
        }
      </div>
    `;
      list.appendChild(card);
    });
}
const videoForm = document.getElementById("videoForm");
if (videoForm) {
  videoForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (
      !getCurrentUser() ||
      !["sardor", "owner"].includes(getCurrentUser().role)
    ) {
      alert("Sizda ruxsat yo‘q");
      return;
    }
    const title = document.getElementById("videoTitle").value.trim();
    const desc = document.getElementById("videoDesc").value.trim();
    const link = document.getElementById("videoLink").value.trim();
    if (!title || !link) {
      alert("To‘liq kiriting");
      return;
    }
    videos = getStore("videos");
    videos.push({
      title,
      desc,
      link,
      author: getCurrentUser().username,
      created: Date.now(),
    });
    setStore("videos", videos);
    videoForm.reset();
    renderVideos();
    alert("Video qo‘shildi");
  });
}
function deleteVideo(idx) {
  if (!getCurrentUser() || getCurrentUser().role !== "owner") {
    alert("Faqat Owner o‘chirishi mumkin");
    return;
  }
  videos = getStore("videos");
  videos.splice(idx, 1);
  setStore("videos", videos);
  renderVideos();
}

/* ---------- NEWS ---------- */
function renderNews() {
  news = getStore("news");
  const list = document.getElementById("newsList");
  const formBox = document.getElementById("newsFormBox");
  if (formBox)
    formBox.classList.toggle(
      "hidden",
      !(
        currentUser &&
        (currentUser.role === "sardor" || currentUser.role === "owner")
      )
    );
  if (!list) return;
  list.innerHTML = "";
  if (news.length === 0) {
    list.innerHTML = `<div class="media-item"><p class="muted">Hozircha yangilik yo‘q</p></div>`;
    return;
  }
  news
    .slice()
    .reverse()
    .forEach((n, idx) => {
      const card = document.createElement("div");
      card.className = "media-item";
      card.innerHTML = `
      <h4>${escapeHtml(n.title)}</h4>
      <p class="muted">${escapeHtml(n.desc)}</p>
      <div style="margin-top:8px;">
        ${
          currentUser && currentUser.role === "owner"
            ? `<button class="btn danger" onclick="deleteNews(${
                news.length - 1 - idx
              })">Oʻchirish</button>`
            : ""
        }
      </div>
    `;
      list.appendChild(card);
    });
}
const newsForm = document.getElementById("newsForm");
if (newsForm) {
  newsForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (
      !getCurrentUser() ||
      !["sardor", "owner"].includes(getCurrentUser().role)
    ) {
      alert("Sizda ruxsat yo‘q");
      return;
    }
    const title = document.getElementById("newsTitle").value.trim();
    const desc = document.getElementById("newsDesc").value.trim();
    if (!title || !desc) return;
    news = getStore("news");
    news.push({
      title,
      desc,
      author: getCurrentUser().username,
      created: Date.now(),
      comments: [],
      likes: 0,
      likedBy: [],
    });
    setStore("news", news);
    newsForm.reset();
    renderNews();
    alert("Yangilik qo‘shildi");
  });
}
function deleteNews(idx) {
  if (!getCurrentUser() || getCurrentUser().role !== "owner") {
    alert("Faqat Owner o‘chirishi mumkin");
    return;
  }
  news = getStore("news");
  news.splice(idx, 1);
  setStore("news", news);
  renderNews();
}

/* ---------- BOOKS ---------- */
function renderBooks() {
  books = getStore("books");
  const list = document.getElementById("bookList");
  const formBox = document.getElementById("bookFormBox");
  if (formBox)
    formBox.classList.toggle(
      "hidden",
      !(currentUser && currentUser.role === "owner")
    );
  if (!list) return;
  list.innerHTML = "";
  if (books.length === 0) {
    list.innerHTML = `<div class="media-item"><p class="muted">Hozircha kitob yo‘q</p></div>`;
    return;
  }
  books
    .slice()
    .reverse()
    .forEach((b, idx) => {
      const card = document.createElement("div");
      card.className = "media-item";
      card.innerHTML = `<h4>${escapeHtml(
        b.title
      )}</h4><p class="muted">${escapeHtml(b.link || "—")}</p>${
        currentUser && currentUser.role === "owner"
          ? `<button class="btn danger" onclick="deleteBook(${
              books.length - 1 - idx
            })">Oʻchirish</button>`
          : ""
      }`;
      list.appendChild(card);
    });
}
const bookForm = document.getElementById("bookForm");
if (bookForm) {
  bookForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!getCurrentUser() || getCurrentUser().role !== "owner") {
      alert("Faqat Owner qo‘sha oladi");
      return;
    }
    const title = document.getElementById("bookTitle").value.trim();
    const link = document.getElementById("bookLink").value.trim();
    books = getStore("books");
    books.push({
      title,
      link,
      author: getCurrentUser().username,
      created: Date.now(),
    });
    setStore("books", books);
    bookForm.reset();
    renderBooks();
    alert("Kitob qo‘shildi");
  });
}
function deleteBook(idx) {
  if (!getCurrentUser() || getCurrentUser().role !== "owner") {
    alert("Faqat Owner o‘chirishi mumkin");
    return;
  }
  books = getStore("books");
  books.splice(idx, 1);
  setStore("books", books);
  renderBooks();
}

/* ---------- ACHIEVEMENTS (YUTUQLAR) with like/dislike/comment ---------- */
function renderAchievements() {
  achievements = getStore("achievements");
  const list = document.getElementById("achList");
  const formBox = document.getElementById("achFormBox");
  if (formBox)
    formBox.classList.toggle(
      "hidden",
      !(
        currentUser &&
        (currentUser.role === "sardor" || currentUser.role === "owner")
      )
    );
  if (!list) return;
  list.innerHTML = "";
  if (achievements.length === 0) {
    list.innerHTML = `<div class="media-item"><p class="muted">Hozircha yutuq yo‘q</p></div>`;
    return;
  }

  // show approved first
  const sorted = achievements.slice().sort((a, b) => {
    if (a.status === "pending" && b.status !== "pending") return 1;
    if (b.status === "pending" && a.status !== "pending") return -1;
    return 0;
  });

  sorted.forEach((ach, idx) => {
    const origIndex = achievements.indexOf(ach);
    if (!ach.likes) ach.likes = 0;
    if (!ach.likedBy) ach.likedBy = [];
    if (!ach.dislikes) ach.dislikes = 0;
    if (!ach.dislikedBy) ach.dislikedBy = [];
    if (!ach.comments) ach.comments = [];
    const card = document.createElement("div");
    card.className = "media-item";
    let controls = "";
    if (ach.status === "pending") {
      controls = `<p class="muted">Tekshirish kutilmoqda</p>${
        currentUser && currentUser.role === "owner"
          ? `<div style="margin-top:8px;"><button class="btn primary" onclick="approveAchievement(${origIndex})">Tasdiqlash</button> <button class="btn danger" onclick="deleteAchievement(${origIndex})">Oʻchirish</button></div>`
          : ""
      }`;
    } else {
      controls = `${
        currentUser && currentUser.role === "owner"
          ? `<div style="margin-top:8px;"><button class="btn danger" onclick="deleteAchievement(${origIndex})">Oʻchirish</button></div>`
          : ""
      }`;
    }
    card.innerHTML = `
      <h4>${escapeHtml(ach.name)}</h4>
      <p class="muted">${escapeHtml(ach.desc)}</p>
      <div class="reaction-box">
        <button class="btn" onclick="likeAchievement(${origIndex})">👍 ${
      ach.likes
    }</button>
        <button class="btn" onclick="dislikeAchievement(${origIndex})">👎 ${
      ach.dislikes
    }</button>
      </div>
      <div class="comments">
        <h5>💬 Kommentlar (${ach.comments.length})</h5>
        <div class="comment-list">${
          ach.comments.length
            ? ach.comments
                .map(
                  (c) =>
                    `<p><strong>${escapeHtml(c.user)}:</strong> ${escapeHtml(
                      c.text
                    )}</p>`
                )
                .join("")
            : '<p class="muted">Hali komment yo‘q</p>'
        }</div>
        ${
          getCurrentUser()
            ? `<form onsubmit="addComment(event, ${origIndex})"><input id="comment-${origIndex}" placeholder="Komment yozing..." required/> <button class="btn small" type="submit">Yuborish</button></form>`
            : '<p class="muted">Komment yozish uchun tizimga kiring</p>'
        }
      </div>
      ${controls}
    `;
    list.appendChild(card);
  });
}
const achForm = document.getElementById("achForm");
if (achForm) {
  achForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (
      !getCurrentUser() ||
      !["sardor", "owner"].includes(getCurrentUser().role)
    ) {
      alert("Sizda ruxsat yoʻq");
      return;
    }
    const name = document.getElementById("achName").value.trim();
    const desc = document.getElementById("achDesc").value.trim();
    const status = getCurrentUser().role === "owner" ? "approved" : "pending";
    achievements = getStore("achievements");
    achievements.push({
      name,
      desc,
      status,
      likes: 0,
      dislikes: 0,
      likedBy: [],
      dislikedBy: [],
      comments: [],
    });
    setStore("achievements", achievements);
    achForm.reset();
    renderAchievements();
    alert(
      status === "pending"
        ? "Yutuq Owner tasdig‘ini kutmoqda"
        : "Yutuq qo‘shildi"
    );
  });
}
function approveAchievement(index) {
  if (!getCurrentUser() || getCurrentUser().role !== "owner") {
    alert("Owner bo‘lish kerak");
    return;
  }
  achievements = getStore("achievements");
  if (!achievements[index]) return;
  achievements[index].status = "approved";
  setStore("achievements", achievements);
  renderAchievements();
}
function deleteAchievement(index) {
  if (!getCurrentUser() || getCurrentUser().role !== "owner") {
    alert("Owner bo‘lish kerak");
    return;
  }
  achievements = getStore("achievements");
  achievements.splice(index, 1);
  setStore("achievements", achievements);
  renderAchievements();
}
function likeAchievement(index) {
  if (!getCurrentUser()) {
    alert("Like uchun tizimga kiring");
    return;
  }
  achievements = getStore("achievements");
  const ach = achievements[index];
  if (!ach.likedBy) ach.likedBy = [];
  if (!ach.dislikedBy) ach.dislikedBy = [];
  if (ach.likedBy.includes(getCurrentUser().username)) {
    alert("Siz allaqachon like bosgansiz");
    return;
  }
  if (ach.dislikedBy.includes(getCurrentUser().username)) {
    ach.dislikes = Math.max(0, ach.dislikes - 1);
    ach.dislikedBy = ach.dislikedBy.filter(
      (u) => u !== getCurrentUser().username
    );
  }
  ach.likes = (ach.likes || 0) + 1;
  ach.likedBy.push(getCurrentUser().username);
  setStore("achievements", achievements);
  renderAchievements();
}
function dislikeAchievement(index) {
  if (!getCurrentUser()) {
    alert("Dislike uchun tizimga kiring");
    return;
  }
  achievements = getStore("achievements");
  const ach = achievements[index];
  if (!ach.likedBy) ach.likedBy = [];
  if (!ach.dislikedBy) ach.dislikedBy = [];
  if (ach.dislikedBy.includes(getCurrentUser().username)) {
    alert("Siz allaqachon dislike bosgansiz");
    return;
  }
  if (ach.likedBy.includes(getCurrentUser().username)) {
    ach.likes = Math.max(0, ach.likes - 1);
    ach.likedBy = ach.likedBy.filter((u) => u !== getCurrentUser().username);
  }
  ach.dislikes = (ach.dislikes || 0) + 1;
  ach.dislikedBy.push(getCurrentUser().username);
  setStore("achievements", achievements);
  renderAchievements();
}
function addComment(e, index) {
  e.preventDefault();
  if (!getCurrentUser()) {
    alert("Komment uchun tizimga kiring");
    return;
  }
  const input = document.getElementById(`comment-${index}`);
  if (!input) return;
  const text = input.value.trim();
  if (!text) return;
  achievements = getStore("achievements");
  achievements[index].comments.push({ user: getCurrentUser().username, text });
  setStore("achievements", achievements);
  renderAchievements();
}

/* ---------- INIT: run page-specific renders ---------- */
document.addEventListener("DOMContentLoaded", () => {
  initAuthUI();
  renderProfile();
  renderVideos();
  renderNews();
  renderBooks();
  renderAchievements();
  // attach click handlers for deletion etc exposed globally
  updateYear();
});

/* Expose some functions globally so buttons in HTML can call them */
window.logout = logout;
window.deleteVideo = deleteVideo;
window.deleteNews = deleteNews;
window.deleteBook = deleteBook;
window.approveAchievement = approveAchievement;
window.deleteAchievement = deleteAchievement;
window.likeAchievement = likeAchievement;
window.dislikeAchievement = dislikeAchievement;
window.addComment = addComment;

// Chatbot
const chatBtn = document.getElementById("chatBtn");
const chatBox = document.getElementById("chatBox");
const closeChat = document.getElementById("closeChat");
const chatBody = document.getElementById("chatBody");
const chatInput = document.getElementById("chatInput");

if (chatBtn) {
  chatBtn.addEventListener("click", () => {
    chatBox.classList.toggle("active"); // animatsiya bilan ochiladi-yopiladi
  });
}
if (closeChat) {
  closeChat.addEventListener("click", () => {
    chatBox.classList.remove("active");
  });
}

// Loader (harfma-harf chiqish + fade out)
document.addEventListener("DOMContentLoaded", () => {
  const loader = document.getElementById("loader");
  if (loader) {
    setTimeout(() => {
      loader.style.animation = "fadeOut 2s ease forwards";
      setTimeout(() => (loader.style.display = "none"), 2000);
    }, 10000); // 9 soniya ko‘rinadi (8-10 oralig‘ida)
  }
});

// Default foydalanuvchilar (faqat birinchi marta yaratish)
if (!localStorage.getItem("users")) {
  const defaultUsers = [
    {
      id: 1,
      name: "Owner",
      email: "owner@maktabtv.uz",
      pass: "owner123",
      role: "owner",
      points: 100,
    },
    {
      id: 2,
      name: "Sardor",
      email: "sardor@maktabtv.uz",
      pass: "sardor123",
      role: "sardor",
      points: 50,
    },
  ];
  localStorage.setItem("users", JSON.stringify(defaultUsers));
}

document.getElementById("newsForm").addEventListener("submit", function (e) {
  e.preventDefault(); // sahifani qayta yuklamaslik uchun

  // inputlardan qiymatlarni olish
  const title = document.getElementById("title").value;
  const content = document.getElementById("content").value;
  const image = document.getElementById("image").value;

  // yangilik uchun HTML yaratish
  const newsItem = document.createElement("div");
  newsItem.classList.add("news-item");
  newsItem.innerHTML = `
    <h3>${title}</h3>
    <p>${content}</p>
    ${image ? `<img src="${image}" alt="Yangilik rasmi" />` : ""}
    <hr>
  `;

  // yangiliklar ro‘yxatiga qo‘shish
  document.getElementById("newsList").prepend(newsItem);

  // formani tozalash
  document.getElementById("newsForm").reset();
});


/* ===== End of app.js ===== */     
