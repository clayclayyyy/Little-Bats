
let data = [
  ["MON", "Monday Night", 15],
  ["TUE", "Tuesday Night", 15],
  ["WED", "Wednesday Night", 15],
  ["THU", "Thursday Night", 15],
  ["FRI", "Friday Night", 15],
  ["SAT", "Saturday Night", 15],
  ["SUN", "Sunday Night", 15]
];

let night = 0, bats = [], stars = [];
let caught = 0;
let gameOver = false;

const BG = "#100D15", CREAM = "#E8DCC8", RED = "#8F3045", MUTED = "#827787";

function setup() {
    let canvas = createCanvas(800, 600);
    canvas.parent("game-container");

  textFont("Georgia");

  for (let i = 0; i < 100; i++)
    stars.push([
      random(width),
      random(115, height),
      random(1, 2.5),
      random(TWO_PI)
    ]);

  makeBats();
}

function draw() {
  background(BG);
  noStroke();

  textAlign(CENTER, CENTER);
  fill(CREAM);
  textSize(29);
  text("Bonne nuit, petite chauve-souris", width / 2, 29);

  // Counter
  textAlign(RIGHT, CENTER);
  fill("#ffffff");
  textSize(16);
  text("CAUGHT: " + caught + "/3", width - 20, 29);

  // Day tabs
  textAlign(CENTER, CENTER);

  let sx = (width - 7 * 82 - 6 * 7) / 2;

  for (let i = 0; i < 7; i++) {
    let x = sx + i * 89;
    let active = i === night;

    stroke(active ? RED : "#39313D");
    fill(active ? "#39202D" : "#1B1620");
    rect(x, 68, 82, 34, 3);

    noStroke();
    fill(active ? CREAM : MUTED);
    textSize(11);
    text(data[i][0], x + 41, 80);

    textSize(9);
    text("NIGHT", x + 41, 93);
  }

  // Stars
  noStroke();

  for (let s of stars) {
    fill(232, 220, 200, 190);
    circle(s[0], s[1], s[2]);
  }

  // Instructions
  fill(MUTED);
  textAlign(CENTER, CENTER);
  textSize(12);
  text("Catch the three purple bats", width / 2, 135);

  // Moving bats
  for (let b of bats) {
    let y = b.y + sin(frameCount * .01 + b.p) * 7;

    push();
    translate(b.x, y);
    rotate(sin(frameCount * .02 + b.p) * .12);

    drawBat(
      b.s,
      sin(frameCount * .05 + b.p) * .4,
      b.special
    );

    pop();

    b.x += b.v;

    if (b.x > width + 35) b.x = -35;
    if (b.x < -35) b.x = width + 35;
  }

  // End of game
  if (gameOver) {
    noStroke();
    fill(16, 13, 21, 220);
    rect(0, 110, width, height - 110);

    textAlign(CENTER, CENTER);

    fill(CREAM);
    textSize(35);
    text("Bonne Nuit, petite chauve-souris", width / 2, height / 2 - 30);

    fill("#a86ce5");
    textSize(16);
    text("You caught all 21 bats!", width / 2, height / 2 + 15);

    fill(MUTED);
    textSize(12);
    text("Click anywhere to play again", width / 2, height / 2 + 55);
  }
}

function drawBat(s, f, special) {
  noStroke();

  // Purple or grey bats
  fill(special ? "#9951e1" : "#B6A8B7");

  for (let side of [-1, 1]) {
    push();
    scale(side, 1);
    scale(1, 1 + f);

    beginShape();
    vertex(0, 0);
    vertex(s * .45, -s * .22);
    vertex(s * 1.15, -s * .68);
    vertex(s * .98, -s * .10);
    vertex(s * .82, s * .02);
    vertex(s * .66, s * .30);
    vertex(s * .38, s * .12);
    vertex(0, s * .22);
    endShape(CLOSE);

    pop();
  }

  ellipse(0, 0, s * .45, s * .65);

  triangle(
    -s * .15, -s * .1,
    -s * .18, -s * .5,
    -s * .02, -s * .2
  );

  triangle(
    s * .15, -s * .1,
    s * .18, -s * .5,
    s * .02, -s * .2
  );
}

function makeBats() {
  bats = [];
  caught = 0;

  let d = data[night];

  // Randomly choose three purple bats
  let specialBats = [];

  while (specialBats.length < 3) {
    let n = floor(random(d[2]));

    if (!specialBats.includes(n)) {
      specialBats.push(n);
    }
  }

  // Create all ten bats
  for (let i = 0; i < d[2]; i++) {
    bats.push({
      x: random(45, width - 45),
      y: random(190, height - 65),
      s: random(15, 25),
      v: random(1, 2) * (random() < .5 ? 1 : -1),
      p: random(TWO_PI),
      special: specialBats.includes(i)
    });
  }
}

function mousePressed() {

  // Restart the game
  if (gameOver) {
    gameOver = false;
    night = 0;
    makeBats();
    return;
  }

  // Check if a purple bat was clicked
  for (let i = bats.length - 1; i >= 0; i--) {
    let b = bats[i];
    let y = b.y + sin(frameCount * .01 + b.p) * 7;

    let clicked = dist(mouseX, mouseY, b.x, y) < b.s;

    if (clicked && b.special) {

      // Remove the caught bat
      bats.splice(i, 1);
      caught++;

      // Move to the next night
      if (caught === 3) {
        if (night < 6) {
          night++;
          makeBats();
        } else {
          gameOver = true;
        }
      }

      break;
    }
  }
}
