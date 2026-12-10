let bats = [];
let stars = [];
let homeCanvas;

function setup() {
    homeCanvas = createCanvas(
        document.documentElement.clientWidth,
        document.body.offsetHeight
    );

    homeCanvas.id("home-bats");
    homeCanvas.parent(document.body);

    makeBats();
    makeStars();

    // Adjust the canvas if the page changes height
    new ResizeObserver(updateCanvasSize).observe(document.body);
}


function draw() {
    clear();

    if (width < 900) return;

    drawStars();

    // Moving bats
    for (let bat of bats) {

        bat.y += bat.speed;

        if (bat.y > height + 40) {
            bat.y = -40;
        }

        let x = bat.x + sin(frameCount * 0.008 + bat.phase) * 25;
        let y = bat.y + sin(frameCount * 0.012 + bat.phase) * 15;

        let flap = sin(frameCount * 0.06 + bat.phase) * 0.35;

        push();

        translate(x, y);
        rotate(sin(frameCount * 0.008 + bat.phase) * 0.15);

        drawBat(bat.size, flap, bat.special);

        pop();
    }
}


/* CREATE BATS */

function makeBats() {

    bats = [];

    for (let i = 0; i < 14; i++) {

        let side = i % 2;

        bats.push({
            x: side === 0
                ? random(width * 0.03, width * 0.15)
                : random(width * 0.85, width * 0.97),

            y: random(height),
            size: random(9, 19),
            speed: random(0.15, 0.4),
            phase: random(TWO_PI),
            special: random() < 0.4
        });
    }
}


/* BAT DESIGN */

function drawBat(s, f, special) {

    noStroke();

    fill("#B6A8B7");

    for (let side of [-1, 1]) {

        push();

        scale(side, 1);
        scale(1, 1 + f);

        beginShape();

        vertex(0, 0);
        vertex(s * 0.45, -s * 0.22);
        vertex(s * 1.15, -s * 0.68);
        vertex(s * 0.98, -s * 0.10);
        vertex(s * 0.82, s * 0.02);
        vertex(s * 0.66, s * 0.30);
        vertex(s * 0.38, s * 0.12);
        vertex(0, s * 0.22);

        endShape(CLOSE);

        pop();
    }

    // Body
    ellipse(0, 0, s * 0.45, s * 0.65);

    // Ears
    triangle(
        -s * 0.15, -s * 0.15,
        -s * 0.18, -s * 0.48,
        0, -s * 0.20
    );

    triangle(
        s * 0.15, -s * 0.15,
        s * 0.18, -s * 0.48,
        0, -s * 0.20
    );
}


/* CREATE STARS */

function makeStars() {

    stars = [];

    for (let i = 0; i < 100; i++) {

        stars.push({
            x: random(1),
            y: random(1),
            size: random(0.8, 2.8),
            speed: random(0.008, 0.025),
            phase: random(TWO_PI),
            sparkle: random() < 0.15
        });
    }
}


/* TWINKLING STARS */

function drawStars() {

    push();

    for (let star of stars) {

        let glow = map(
            sin(frameCount * star.speed + star.phase),
            -1, 1, 15, 230
        );

        let x = star.x * width;
        let y = star.y * height;

        noStroke();

        // Soft glow
        fill(190, 140, 255, glow * 0.12);
        circle(x, y, star.size * 4);

        // Main star
        fill(235, 215, 255, glow);
        circle(x, y, star.size);

        // Small four-point sparkles
        if (star.sparkle) {

            stroke(225, 200, 255, glow * 0.8);
            strokeWeight(0.7);

            let s = star.size * 1.6;

            line(x - s, y, x + s, y);
            line(x, y - s, x, y + s);
        }
    }

    pop();
}



/* RESIZE ANIMATION WITH PAGE */

function updateCanvasSize() {

    let newWidth = document.documentElement.clientWidth;
    let newHeight = document.body.offsetHeight;

    if (newWidth !== width || newHeight !== height) {

        resizeCanvas(newWidth, newHeight);
        makeBats();
    }
}


function windowResized() {

    updateCanvasSize();
}

// PURPLE CURSOR GLOW
