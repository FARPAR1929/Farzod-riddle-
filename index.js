
/* ================= ELEMENTLARNI USHLASH ================= */
// ===== ELEMENTLAR =====
const levels = document.getElementById("levels");
const game = document.getElementById("game");
const timerEl = document.getElementById("timer");
const indicators = document.getElementById("indicators");
const question = document.getElementById("question");
const answer = document.getElementById("answer");
const result = document.getElementById("result");
const aiText = document.getElementById("aiText");
const finalScreen = document.getElementById("finalScreen");
/* ================= MUSIQA ================= */
let music = document.getElementById("bgMusic");
let soundOn = false;

function toggleSound(){
    if (!music) return;
    if (!soundOn) {
        music.muted = false;
        music.play().catch(() => {});
        document.getElementById("soundBtn").innerText = "🔊";
    } else {
        music.pause();
        document.getElementById("soundBtn").innerText = "🔇";
    }
    soundOn = !soundOn;
}

/* ================= PUL ================= */
let money = 0;

/* ================= +10$ ANIMATSIYA ================= */
function showMoneyAnimation() {
    const el = document.createElement("div");
    el.innerText = "+10$ 💰";
    el.style.position = "fixed";
    el.style.top = "50%";
    el.style.left = "50%";
    el.style.transform = "translate(-50%, -50%)";
    el.style.fontSize = "36px";
    el.style.fontWeight = "bold";
    el.style.color = "#2ecc71";
    el.style.zIndex = "9999";
    el.style.transition = "all 2s ease";

    document.body.appendChild(el);

    setTimeout(() => {
        el.style.top = "40%";
        el.style.opacity = "0";
    }, 50);

    setTimeout(() => el.remove(), 2000);
}

/* ================= DO‘KON BUYUMLARI ================= */
const shopItems = [
    { name: "🍳 Tefal", price: 20 },
    { name: "🫖 Choynak", price: 30 },
    { name: "🧢 To‘ppi", price: 40 },
    { name: "🚲 Velosiped", price: 70 },
    { name: "📺 Televizor", price: 90 },
    { name: "📻 Radio", price: 60 },
    { name: "🛋️ Divan", price: 120 },
    { name: "🪑 Kreslo", price: 110 },
    { name: "💻 Kompyuter", price: 150 },
    { name: "❄️ Konditsioner", price: 180 },
    { name: "🔥 Gaz plitasi", price: 160 },
    { name: "🐶 Uy hayvoni", price: 170 },
    { name: "📱 Telefon", price: 220 },
    { name: "🛵 Skuter", price: 240 },
    { name: "✈️ Dubayga bilet", price: 250 }
];

/* ================= SAVOLLAR (HAMMASI) ================= */
const levelsData = {
    1: [
        { q: "Python nima?", a: "dasturlash tili", hint: "Programming language" },
        { q: "Massiv nima?", a: "elementlar toplami", hint: "Bir nechta qiymat" },
        { q: "JSON bu?", a: "malumot formati", hint: "Data format" },
        { q: "OOP nima?", a: "paradigma", hint: "Programming modeli" },
        { q: "Obyekt nima?", a: "klass instansiyasi", hint: "Classdan" }
    ],
    2: [
        { q: "HTML nima?", a: "belgilash tili", hint: "Markup" },
        { q: "CSS nima uchun?", a: "dizayn", hint: "Style" },
        { q: "JS nima?", a: "dasturlash tili", hint: "Interaktiv" },
        { q: "Brauzer nima qiladi?", a: "sahifa ochadi", hint: "Web" },
        { q: "Internet nima?", a: "tarmoq", hint: "Network" }
    ],
    3: [
        { q: "Kompyuter nima?", a: "hisoblash qurilmasi", hint: "Hisoblaydi" },
        { q: "Monitor nima?", a: "ekran", hint: "Ko‘rsatadi" },
        { q: "Klaviatura nima?", a: "kiritish qurilmasi", hint: "Yozish" },
        { q: "Sichqoncha nima?", a: "boshqaruv qurilmasi", hint: "Mouse" },
        { q: "Fayl nima?", a: "malumot", hint: "Data" }
    ],
    4: [
        { q: "Algoritm nima?", a: "ketma ketlik", hint: "Qadamlar" },
        { q: "Login nima?", a: "kirish", hint: "Account" },
        { q: "Parol nima?", a: "himoya", hint: "Secret" },
        { q: "Server nima qiladi?", a: "xizmat qiladi", hint: "Service" },
        { q: "Client nima?", a: "foydalanuvchi", hint: "User" }
    ],
    5: [
        { q: "Bug nima?", a: "xato", hint: "Error" },
        { q: "Update nima?", a: "yangilash", hint: "Refresh" },
        { q: "Save nima?", a: "saqlash", hint: "Store" },
        { q: "Delete nima?", a: "ochirish", hint: "Remove" },
        { q: "URL nima?", a: "manzil", hint: "Address" }
    ]
};

/* ================= GLOBAL ================= */
let level = 1;
let riddles = [];
let current = 0;
let time = 25;
let timer;

/* ================= LEVEL BOSISH ================= */
document.querySelectorAll(".level").forEach(div => {
    div.addEventListener("click", () => {
        if (div.classList.contains("locked")) return;
        startGame(Number(div.dataset.level));
    });
});
/* ================= START ================= */
function startGame(lvl) {
    level = lvl;
    riddles = levelsData[lvl];

    if (!riddles) {
        alert("Bu levelda savollar yo‘q!");
        return;
    }

    current = 0;

    levels.style.display = "none";
    game.style.display = "block";

    indicators.innerHTML = "";
    riddles.forEach(() => {
        indicators.innerHTML += "<span class='dot'></span>";
    });

    loadQuestion();
}
/* ================= QUESTION + ANIMATSIYALI TIMER ================= */
function loadQuestion() {
    clearInterval(timer);
    time = 25;

    timerEl.innerText = "⏱ " + time;
    timerEl.className = "timer-green";

    timer = setInterval(() => {
        time--;
        timerEl.innerText = "⏱ " + time;

        if (time > 15) timerEl.className = "timer-green";
        else if (time > 5) timerEl.className = "timer-yellow";
        else timerEl.className = "timer-red";

        if (time <= 0) {
            clearInterval(timer);
            checkAnswer(true);
        }
    }, 1000);

    question.innerText = riddles[current].q;
    answer.value = "";
    result.innerText = "";
    aiText.innerText = "";
}
/* ================= CHECK ================= */
function checkAnswer(timeout = false) {
    if (!riddles[current]) return;

    clearInterval(timer);

    const user = answer.value.trim().toLowerCase();
    const correct = riddles[current].a.toLowerCase();
    const dot = document.querySelectorAll(".dot")[current];

    if (!timeout && user === correct) {
        dot.classList.add("correct");
        money += 10;
        showMoneyAnimation();
        result.innerText = "✅ To‘g‘ri!";
    } else {
        dot.classList.add("wrong");
        result.innerText = "❌ Javob: " + correct;
    }

    current++;

    setTimeout(() => {
    if (current < riddles.length) {
        loadQuestion();
    } else {
        finishLevel(); // ❗ endi showFinalScreen emas
    }
}, 900);
}
    function finishLevel() {
    game.style.display = "none";

    // agar keyingi level bo‘lsa
    if (levelsData[level + 1]) {
        level++;

        // keyingi levelni ochish
       
        levels.style.display = "flex";
        alert("✅ Level tugadi! Keyingi level ochildi 🔓");
    } 
    // agar oxirgi level bo‘lsa
    else {
        showFinalScreen();
    }
}


/* ================= FINAL + DO‘KON ================= */
function showFinalScreen() {
    game.style.display = "none";
    finalScreen.style.display = "flex";

    finalScreen.innerHTML = `
        <div class="finalBox">
            <h1>🛒 Do‘kon</h1>
            <p id="moneyText">💰 Sizda: <b>${money}$</b></p>
            <div id="shopList"></div>
            <br>
            <button onclick="location.reload()">Qayta o‘ynash 🔁</button>
        </div>
    `;

    const shopList = document.getElementById("shopList");

    shopItems.forEach(item => {
    if (item.price <= money) {
        const btn = document.createElement("button");
        btn.innerText = `${item.name} — ${item.price}$`;
        btn.onclick = () => buyItem(item, btn);
        shopList.appendChild(btn);
    }
});

    if (!shopList.innerHTML) {
        shopList.innerHTML = "❌ Pul yetarli emas 😢";
    }
}

/* ================= BUY ================= */
function buyItem(item, btn) {
    if (money < item.price) {
        alert("❌ Pul yetarli emas!");
        return;
    }

    money -= item.price;

    btn.innerText = "✅ Sotib olindi";
    btn.disabled = true;
    btn.style.opacity = "0.6";

    document.getElementById("moneyText").innerHTML =
        `💰 Sizda: <b>${money}$</b>`;

    alert(`🎉 ${item.name} sotib olindi!`);
}

/* ================= AI ================= */
function askFakeAI() {
    aiText.innerText = "🤖 AI yordam: " + riddles[current].hint;
}

/* ================= ENTER ================= */
answer.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        e.preventDefault(); // 🔴 ENG MUHIM
        if (answer.value.trim() !== "") {
            checkAnswer();
        }
    }
});
function finishLevel() {
    game.style.display = "none";

    // agar oxirgi level bo‘lmasa
    if (level < 5) {
        level++;

        // keyingi levelni ochish
        document.querySelectorAll(".level").forEach(div => {
            if (+div.dataset.level === level) {
                div.classList.remove("locked");
                div.classList.add("unlocked");
                div.innerText = level;
            }
        });

        // level tanlash ekraniga qaytish
        levels.style.display = "flex";
    } 
    // agar 5-level tugagan bo‘lsa
    else {
        showFinalScreen(); // ✅ FAQAT SHU YERDA DO‘KON
    }
}