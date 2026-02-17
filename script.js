const character = document.getElementById("character");
const obstacle = document.getElementById("obstacle");
const gameArea = document.getElementById("gameArea");
const scoreElement = document.getElementById("score");

let score = 0;
let isGameOver = false;

// Zıplama fonksiyonu
function jump() {
    if (isGameOver) return;
    if (character.classList != "animate") {
        character.classList.add("animate");
        setTimeout(function() {
            character.classList.remove("animate");
        }, 500);
    }
}

// Mobilde dokunma ve Masaüstünde tıklama desteği
gameArea.addEventListener("mousedown", jump); // Mouse tıklaması
gameArea.addEventListener("touchstart", function(e) {
    e.preventDefault(); // Sayfanın kaymasını engeller
    jump();
});

// Klavye desteği
window.addEventListener("keydown", function(e) {
    if (e.code === "Space") jump();
});

// Çarpışma Kontrolü
let checkDead = setInterval(function() {
    let characterBottom = parseInt(window.getComputedStyle(character).getPropertyValue("bottom"));
    let obstacleLeft = parseInt(window.getComputedStyle(obstacle).getPropertyValue("left"));

    // Çarpışma hassasiyet ayarı
    if (obstacleLeft < 90 && obstacleLeft > 50 && characterBottom <= 40) {
        isGameOver = true;
        obstacle.style.animation = "none";
        obstacle.style.display = "none";
        alert("Oyun Bitti! Skorun: " + Math.floor(score));
        location.reload(); 
    } else if (!isGameOver) {
        score += 0.01; // Skorun daha yavaş artması için
        scoreElement.innerHTML = Math.floor(score);
    }
}, 10);