const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

canvas.width = 500;
canvas.height = 600;

let score = 0;
let lives = 3;
let level = 1;

const scoreDisplay = document.getElementById("score");
const livesDisplay = document.getElementById("lives");
const highScoreDisplay = document.getElementById("highScore");
const sound = document.getElementById("sound");

/* HIGH SCORE */
let highScore = localStorage.getItem("highScore") || 0;
highScoreDisplay.textContent = highScore;

/* PLAYER */
const player = {
    x: 220,
    y: 550,
    width: 70,
    height: 20,
    color: "cyan"
};

let objects = [];
let particles = [];

/* CREARE OBIECT */
function createObject() {
    let obj = {
        x: Math.random() * 480,
        y: 0,
        size: 15 + Math.random() * 10,
        color: Math.random() > 0.8 ? "red" : "lime",
        speed: 2 + level
    };
    objects.push(obj);
}

/* PARTICULE */
function createParticles(x, y, color) {
    for (let i = 0; i < 10; i++) {
        particles.push({
            x: x,
            y: y,
            dx: (Math.random() - 0.5) * 4,
            dy: (Math.random() - 0.5) * 4,
            life: 30,
            color: color
        });
    }
}

/* setTimeout spawn */
function spawnObjects() {
    createObject();
    setTimeout(spawnObjects, 800 - level * 50);
}
spawnObjects();

/* CONTROL */
document.addEventListener("mousemove", (e) => {
    player.x = e.clientX - canvas.offsetLeft - player.width / 2;
});

/* DESENARE PLAYER */
function drawPlayer() {
    ctx.fillStyle = player.color;
    ctx.fillRect(player.x, player.y, player.width, player.height);
}

/* OBIECTE */
function drawObjects() {
    objects.forEach((obj, index) => {
        ctx.fillStyle = obj.color;
        ctx.beginPath();
        ctx.arc(obj.x, obj.y, obj.size, 0, Math.PI * 2);
        ctx.fill();

        obj.y += obj.speed;

        /* COLIZIUNE */
        if (
            obj.y + obj.size > player.y &&
            obj.x > player.x &&
            obj.x < player.x + player.width
        ) {
            createParticles(obj.x, obj.y, obj.color);

            if (obj.color === "lime") {
                score++;
                sound.play();
            } else {
                lives--;
            }

            scoreDisplay.textContent = score;
            livesDisplay.textContent = lives;

            objects.splice(index, 1);
        }

        /* Pierdere viață */
        if (obj.y > canvas.height) {
            lives--;
            livesDisplay.textContent = lives;
            objects.splice(index, 1);
        }
    });
}

/* PARTICULE */
function drawParticles() {
    particles.forEach((p, index) => {
        ctx.fillStyle = p.color;
        ctx.fillRect(p.x, p.y, 3, 3);

        p.x += p.dx;
        p.y += p.dy;
        p.life--;

        if (p.life <= 0) {
            particles.splice(index, 1);
        }
    });
}

/* LEVEL SYSTEM */
function updateLevel() {
    level = Math.floor(score / 5) + 1;
}

/* GAME OVER */
function gameOver() {
    if (score > highScore) {
        localStorage.setItem("highScore", score);
    }
    alert("Game Over!");
    location.reload();
}

/* GAME LOOP */
function gameLoop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    drawPlayer();
    drawObjects();
    drawParticles();

    updateLevel();

    if (lives <= 0) {
        gameOver();
        return;
    }

    requestAnimationFrame(gameLoop);
}

gameLoop();
