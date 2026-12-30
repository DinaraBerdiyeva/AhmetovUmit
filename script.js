
// Kar yağışı
const snow = document.getElementById("snow");

for (let i = 0; i < 80; i++) {

    const flake = document.createElement("span");

    flake.className = "snowflake";
    flake.textContent = "❄";

    flake.style.left = Math.random() * 100 + "vw";
    flake.style.fontSize = Math.random() * 15 + 5 + "px";
    flake.style.opacity = Math.random();

    flake.style.animationDuration =
        Math.random() * 7 + 5 + "s";

    flake.style.animationDelay =
        -Math.random() * 10 + "s";

    snow.appendChild(flake);
}

// Müzik
const music = document.getElementById("music");
const musicBtn = document.getElementById("musicBtn");

music.volume = 0.5;

async function playMusic() {
    try {
        await music.play();
        musicBtn.textContent = "🔇 Выключить музыку";
    } catch (error) {
        musicBtn.textContent = "🎵 Включить музыку";
    }
}

musicBtn.addEventListener("click", () => {

    if (music.paused) {
        playMusic();
    } else {
        music.pause();
        musicBtn.textContent = "🎵 Включить музыку";
    }

});

// Sürpriz mektup
const giftBtn = document.getElementById("giftBtn");
const letter = document.getElementById("letter");

giftBtn.addEventListener("click", () => {

    letter.classList.add("show");

    giftBtn.textContent = "🎉 С Новым годом!";

    if (music.paused) {
        playMusic();
    }

    letter.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

});
