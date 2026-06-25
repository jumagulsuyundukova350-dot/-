function startScattering(type) {
    let containerId = "";
    let items = [];

    if (type === "letters") {
        containerId = "scatter-game";
        items = ["А", "Б", "В", "Г", "Д", "Е", "Ж", "З", "И", "К", "Л", "М", "Н", "О", "П", "Р", "С", "Т", "У", "Ф", "Х", "Ц", "Ч", "Ш", "Ы", "Э", "Ю", "Я"];
    } else if (type === "numbers") {
        containerId = "scatter-calc";
        items = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0", "+", "-", "%", "X", "=", "/", "√", "π"];
    } else if (type === "cars") {
        containerId = "scatter-car";
        items = ["🚗", "🚙", "🏎️", "🚓", "🚘", "🚖", "⚙️", "🔧", "🏁"];
    } else if (type === "kitchen") {
        containerId = "scatter-kitchen";
        items = ["🍲", "🥟", "🍛", "☕", "🥖", "🌶️", "🥩", "🥗"];
    } else {
        containerId = "scatter-timer";
        items = ["⏱️", "⏰", "⏳", "⏳", "秒", "Min", "Sec"];
    }

    const container = document.getElementById(containerId);
    if (!container) return;
    
    container.innerHTML = ""; 

    for (let i = 0; i < 40; i++) {
        const particle = document.createElement("div");
        particle.className = "flying-particle";
        particle.textContent = items[Math.floor(Math.random() * items.length)];

        const startX = Math.random() * 100 + "vw";
        const startY = Math.random() * 100 + "vh";
        const moveX = (Math.random() - 0.5) * 300 + "px";
        const moveY = (Math.random() - 0.5) * 300 + "px";
        const rotate = (Math.random() - 0.5) * 360 + "deg";
        const duration = (Math.random() * 4 + 3) + "s"

        particle.style.setProperty("--start-x", startX);
        particle.style.setProperty("--start-y", startY);
        particle.style.setProperty("--move-x", moveX);
        particle.style.setProperty("--move-y", moveY);
        particle.style.setProperty("--rotate", rotate);
        particle.style.setProperty("--duration", duration);

        container.appendChild(particle);
    }
}

function openFolder(folderId, scatterType) {
    let allOverlays = document.getElementsByClassName("folder-fullscreen");
    for (let i = 0; i < allOverlays.length; i++) {
        allOverlays[i].classList.remove("active-view");
    }

    let selectedFolder = document.getElementById(folderId);
    if (selectedFolder) {
        selectedFolder.classList.add("active-view");
        document.body.classList.add("folder-open");
        
        startScattering(scatterType);
    }
}

// Папкадан чыгуу
function closeFolder() {
    let allOverlays = document.getElementsByClassName("folder-fullscreen");
    for (let i = 0; i < allOverlays.length; i++) {
        allOverlays[i].classList.remove("active-view");
    }
    document.body.classList.remove("folder-open");
}

let calcDisplay = document.getElementById("calc-display");

function pressNum(num) {
    let display = document.getElementById("calc-display");
    display.value += num;
}

function clearCalc() {
    document.getElementById("calc-display").value = "";
}

function calculate() {
    let display = document.getElementById("calc-display");
    try {
        display.value = eval(display.value);
        unlockAchievement("ach-math");
    } catch (err) {
        display.value = "Ката!";
    }
}

let timerInterval;
let totalSeconds = 0;

function startTimer() {
    clearInterval(timerInterval);
    timerInterval = setInterval(() => {
        totalSeconds++;
        let hrs = Math.floor(totalSeconds / 3600).toString().padStart(2, '0');
        let mins = Math.floor((totalSeconds % 3600) / 60).toString().padStart(2, '0');
        let secs = (totalSeconds % 60).toString().padStart(2, '0');
        document.getElementById("timer-display").innerText = `${hrs}:${mins}:${secs}`;
    }, 1000);
}

function stopTimer() { clearInterval(timerInterval); }
function resetTimer() {
    clearInterval(timerInterval);
    totalSeconds = 0;
    document.getElementById("timer-display").innerText = "00:00:00";
}

function updateCarPrice() {
    let select = document.getElementById("car-select");
    let price = select.value;
    document.getElementById("car-price").innerText = "Баасы: $" + Number(price).toLocaleString();
}

const riddles = [
    { question: "Эрте менен төрт буттап басат. Түштө эки буттап басат. Кечинде үч буттап басат?", answer: "БАЛА, ЖАШТЫК, КАРЫЛЫК" },
    { question: "Бири жылмайып, бири мостоет, Тамдын боорунан. Бирок жансыздай, кыймылсыз.", answer: "СҮРӨТТӨР" },
    { question: "Аралаштырып айтканын уксаң, абдан таттуу. Бирден талдап түшүнсөң, уудан ачуу.", answer: "УШАКЧЫ" }
];

let index = 0; let current = "";
loadRiddle();

function cleanText(text) { return text.replace(/[\s,.]/g, "").toUpperCase(); }

function loadRiddle() {
    current = "";
    document.getElementById("game-result").innerText = "";
    document.getElementById("game-result").className = "";
    document.getElementById("answerBoxes").innerHTML = "";
    document.getElementById("letters").innerHTML = "";

    if (index >= riddles.length) {
        document.getElementById("riddleText").innerText = "🎉 Бардык табышмактар бүттү! Сиз жеңдиңиз!";
        document.querySelector(".game-controls").style.display = "none";
        unlockAchievement("ach-riddle");
        return;
    }

    document.getElementById("riddleText").innerText = riddles[index].question;
    let answer = cleanText(riddles[index].answer);

    for (let i = 0; i < answer.length; i++) {
        let box = document.createElement("div");
        box.className = "box";
        box.id = "box" + i;
        document.getElementById("answerBoxes").appendChild(box);
    }

    let lettersArray = answer.split("");
    lettersArray.sort(() => Math.random() - 0.5);

    lettersArray.forEach(letter => {
        let btn = document.createElement("div");
        btn.className = "letter";
        btn.textContent = letter;
        btn.onclick = function() {
            if (current.length < answer.length) {
                document.getElementById("box" + current.length).textContent = letter;
                current += letter;
            }
        };
        document.getElementById("letters").appendChild(btn);
    });
}

function checkAnswer() {
    let correct = cleanText(riddles[index].answer);
    let resultElement = document.getElementById("game-result");

    if (current === correct) {
        resultElement.textContent = "🎉 Абдан жакшы! Туура жооп!";
        resultElement.className = "success";
        setTimeout(function() { index++; loadRiddle(); }, 1500);
    } else {
        resultElement.textContent = "❌ Жооп ката. Кайра аракет кылып көрүңүз!";
        resultElement.className = "error";
    }
}

function removeLetter() {
    if (current.length > 0) {
        let lastIndex = current.length - 1;
        document.getElementById("box" + lastIndex).textContent = "";
        current = current.slice(0, -1);
    }
}

document.addEventListener("DOMContentLoaded", () => {
    const savedAchievements = JSON.parse(localStorage.getItem("jumagul_achievements")) || [];
    savedAchievements.forEach(id => {
        let card = document.getElementById(id);
        if(card) { card.classList.remove("locked"); card.classList.add("unlocked"); card.querySelector(".status-label").innerText = "Ачылды! 🎉"; }
    });
});

function unlockAchievement(id) {
    let card = document.getElementById(id);
    if (card && card.classList.contains("locked")) {
        card.classList.remove("locked"); card.classList.add("unlocked");
        card.querySelector(".status-label").innerText = "Ачылды! 🎉";
        let saved = JSON.parse(localStorage.getItem("jumagul_achievements")) || [];
        if(!saved.includes(id)) { saved.push(id); localStorage.setItem("jumagul_achievements", JSON.stringify(saved)); }
    }
}