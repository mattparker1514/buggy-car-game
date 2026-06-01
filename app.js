<!DOCTYPE html>
<html>
<head>
  <title>Buggy Car Game</title>
  <style>
    body { margin: 0; overflow: hidden; background: #222; }
    canvas { display: block; margin: auto; background: #444; }
  </style>
</head>
<body>
<canvas id="game" width="500" height="700"></canvas>

<script>
const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

const keys = {};

const car = {
  x: 225,
  y: 550,
  width: 50,
  height: 90,
  speed: 0,
  maxSpeed: 6,
  acceleration: 0.2,
  friction: 0.05
};

const obstacles = [
  { x: 100, y: 100, w: 60, h: 80 },
  { x: 300, y: -200, w: 60, h: 80 },
  { x: 200, y: -500, w: 60, h: 80 }
];

document.addEventListener("keydown", e => {
  keys[e.key] = true;
});

document.addEventListener("keyup", e => {
  keys[e.key] = false;
});

function updateControls() {
  // Intentional bug #1:
  // ArrowUp should increase speed, but this decreases it.
  if (keys["ArrowUp"]) {
    car.speed -= car.acceleration;
  }

  // Intentional bug #2:
  // ArrowDown should slow the car down, but this speeds it up.
  if (keys["ArrowDown"]) {
    car.speed += car.acceleration;
  }

  // Intentional bug #3:
  // Steering is reversed.
  if (keys["ArrowLeft"]) {
    car.x += 5;
  }

  if (keys["ArrowRight"]) {
    car.x -= 5;
  }

  // Intentional bug #4:
  // Max speed clamp only works in one direction.
  if (car.speed > car.maxSpeed) {
    car.speed = car.maxSpeed;
  }

  // Friction
  if (!keys["ArrowUp"] && !keys["ArrowDown"]) {
    if (car.speed > 0) car.speed -= car.friction;
    if (car.speed < 0) car.speed += car.friction;
  }
}

function updateObstacles() {
  for (const obs of obstacles) {
    obs.y += 3 + Math.abs(car.speed);

    if (obs.y > canvas.height) {
      obs.y = -100;
      obs.x = Math.random() * (canvas.width - obs.w);
    }
  }
}

function checkCollision(a, b) {
  return (
    a.x < b.x + b.w &&
    a.x + a.width > b.x &&
    a.y < b.y + b.h &&
    a.y + a.height > b.y
  );
}

function drawRoad() {
  ctx.fillStyle = "#333";
  ctx.fillRect(80, 0, 340, canvas.height);

  ctx.strokeStyle = "white";
  ctx.lineWidth = 4;
  ctx.setLineDash([30, 25]);

  ctx.beginPath();
  ctx.moveTo(250, 0);
  ctx.lineTo(250, canvas.height);
  ctx.stroke();

  ctx.setLineDash([]);
}

function drawCar() {
  ctx.fillStyle = "red";
  ctx.fillRect(car.x, car.y, car.width, car.height);

  ctx.fillStyle = "black";
  ctx.fillRect(car.x + 8, car.y + 10, 10, 20);
  ctx.fillRect(car.x + 32, car.y + 10, 10, 20);
  ctx.fillRect(car.x + 8, car.y + 60, 10, 20);
  ctx.fillRect(car.x + 32, car.y + 60, 10, 20);
}

function drawObstacles() {
  ctx.fillStyle = "blue";
  for (const obs of obstacles) {
    ctx.fillRect(obs.x, obs.y, obs.w, obs.h);
  }
}

function gameLoop() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  updateControls();
  updateObstacles();

  drawRoad();
  drawCar();
  drawObstacles();

  for (const obs of obstacles) {
    if (checkCollision(car, obs)) {
      ctx.fillStyle = "white";
      ctx.font = "40px Arial";
      ctx.fillText("CRASH!", 170, 350);
      return;
    }
  }

  requestAnimationFrame(gameLoop);
}

gameLoop();
</script>
</body>
</html>
