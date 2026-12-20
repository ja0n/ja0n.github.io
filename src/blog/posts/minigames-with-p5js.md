---
title: "Minigames with p5.js"
date: "2026-12-20"
excerpt: "The game loop, rectangle collision, and a mini Space Invaders built step by step with p5.js."
tags: ["javascript", "p5js", "games"]
author: "ja0n"
---

This post is the written version of my talk on making minigames with p5.js. The talk covered the ideas: the game loop and collision. Here I also put them to work and build a small Space Invaders.

Press **Run** above a code block to try it right here, next to the post. To change the code yourself, paste it into the [p5.js web editor](https://editor.p5js.org). There is nothing to install.

## Processing and p5.js

[Processing](https://processing.org) is a language and a small editor made for drawing with code. You write a few lines, press play, and a window shows the result.

[p5.js](https://p5js.org) brings the same idea to JavaScript and the browser. A program is called a sketch, and it draws on a canvas in the page.

## The game loop

Almost every game has the same skeleton. It starts, then repeats a few steps until it is time to stop:

```text
Start
  |
  v
Is it running? -- no --> Stop
  |  ^
 yes |
  |  +--------------------+
  v                       |
Read the player's input   |
  |                       |
  v                       |
Update the game state     |
  |                       |
  v                       |
Draw the screen           |
  |                       |
  v                       |
Wait for the next frame --+
```

In p5.js you don't write this loop yourself. You fill in two functions:

```javascript
function setup() {
  // runs once, at the start
}

function draw() {
  // runs again for every frame, usually 60 times per second
}
```

p5.js calls `draw()` over and over and does the waiting. Our job is to update the game and draw it once per call.

## Collision

Did the shot hit the alien? If we treat both as rectangles, we only need the position and size of each one. On a canvas, `x` grows to the right, `y` grows **down**, and a rectangle's position is its top left corner:

```text
x,y    width                x,y    width
 +--------------+            +--------------+
 |              |            |              |
 |  Rectangle 1 | height     |  Rectangle 1 |
 |              |            |      x,y     |
 +--------------+            |       +------+-------+
                             |       |      |       |
        x,y                  +-------+------+       |
         +--------------+            |  Rectangle 2 |
         |              |            |              |
         |  Rectangle 2 |            +--------------+
         |              |
         +--------------+

      no collision                  collision
```

Two rectangles collide when they overlap both horizontally and vertically:

```javascript sketch=part
function rectCollision(x1, y1, w1, h1, x2, y2, w2, h2) {
  return (
    x1 + w1 >= x2 && // the right side of 1 reaches the left side of 2
    x1 <= x2 + w2 && // the left side of 1 is not past the right side of 2
    y1 + h1 >= y2 && // the bottom of 1 reaches the top of 2
    y1 <= y2 + h2 // the top of 1 is not past the bottom of 2
  );
}
```

If any of the four checks fails, there is a gap between the rectangles. Because of the `=` in each comparison, rectangles that only touch also count as a collision.

## Building the game

The inspiration is [Space Invaders](https://en.wikipedia.org/wiki/Space_Invaders): aliens march from side to side, come down a little at each edge, and you shoot them before they reach you. Ours has no sprites, only rectangles.

Each step adds to the previous one. When a step shows a function you already have, such as `draw()`, replace the old version. If you would rather read it all at once, skip to the [full code](#the-full-code).

### 1. A player that moves

```javascript sketch=step
const PLAYER_W = 30;
const PLAYER_H = 10;
const PLAYER_Y = 370;

let playerX;

function setup() {
  createCanvas(400, 400);
  noStroke();
  playerX = width / 2 - PLAYER_W / 2;
}

function draw() {
  movePlayer();

  background(0);
  drawPlayer();
}

function movePlayer() {
  if (keyIsDown(LEFT_ARROW)) playerX -= 4;
  if (keyIsDown(RIGHT_ARROW)) playerX += 4;
  playerX = constrain(playerX, 0, width - PLAYER_W);
}

function drawPlayer() {
  fill(0, 255, 0);
  rect(playerX, PLAYER_Y, PLAYER_W, PLAYER_H);
}
```

`draw()` already has the shape of the game loop: read the input and update first, then draw. `background(0)` paints everything black, which erases the previous frame. Without it, the player would leave a trail.

`keyIsDown()` tells us whether a key is being held right now, which gives smooth movement. `constrain()` keeps the player inside the canvas.

### 2. Shooting

As in the original, only one shot can be on the screen at a time. A single variable is enough: it holds the shot, or `null` when there is none.

```javascript sketch=step
const SHOT_W = 2;
const SHOT_H = 10;

let shot = null;

function draw() {
  movePlayer();
  moveShot();

  background(0);
  drawPlayer();
  drawShot();
}

function keyPressed() {
  if (key === ' ' && !shot) {
    shot = { x: playerX + PLAYER_W / 2 - SHOT_W / 2, y: PLAYER_Y - SHOT_H };
  }
}

function moveShot() {
  if (!shot) return;
  shot.y -= 8;
  if (shot.y + SHOT_H < 0) shot = null;
}

function drawShot() {
  if (!shot) return;
  fill(255);
  rect(shot.x, shot.y, SHOT_W, SHOT_H);
}
```

p5.js calls `keyPressed()` when a key goes down, so it suits single actions like firing. The shot moves up, so its `y` gets smaller. Once it leaves the top, we clear it and the player can fire again.

### 3. The aliens

Two nested loops build a grid of 4 rows and 8 columns:

```javascript sketch=step
const ALIEN_W = 24;
const ALIEN_H = 16;

let aliens;
let alienSpeed;

function setup() {
  createCanvas(400, 400);
  noStroke();
  playerX = width / 2 - PLAYER_W / 2;
  createAliens();
}

function draw() {
  movePlayer();
  moveShot();
  moveAliens();

  background(0);
  drawPlayer();
  drawShot();
  drawAliens();
}

function createAliens() {
  aliens = [];
  alienSpeed = 1;
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 8; col++) {
      aliens.push({ x: 10 + col * 36, y: 40 + row * 28 });
    }
  }
}

function moveAliens() {
  const atEdge = aliens.some(
    (alien) => alien.x + alienSpeed < 0 || alien.x + ALIEN_W + alienSpeed > width
  );

  if (atEdge) {
    alienSpeed = -alienSpeed;
    for (const alien of aliens) alien.y += 12;
  } else {
    for (const alien of aliens) alien.x += alienSpeed;
  }
}

function drawAliens() {
  fill(255);
  for (const alien of aliens) rect(alien.x, alien.y, ALIEN_W, ALIEN_H);
}
```

The aliens move as a group. If the next move would take any of them off the canvas, they all step down and turn around. Otherwise, they all move sideways.

### 4. Hits and score

Time to use `rectCollision`. Add the function from the collision section to your sketch, then this:

```javascript sketch=step
let score = 0;

function draw() {
  movePlayer();
  moveShot();
  moveAliens();
  checkHit();

  background(0);
  drawPlayer();
  drawShot();
  drawAliens();
  drawScore();
}

function checkHit() {
  if (!shot) return;

  const hit = aliens.findIndex((alien) =>
    rectCollision(shot.x, shot.y, SHOT_W, SHOT_H, alien.x, alien.y, ALIEN_W, ALIEN_H)
  );
  if (hit === -1) return;

  aliens.splice(hit, 1);
  shot = null;
  score += 10;
}

function drawScore() {
  fill(255);
  textSize(14);
  textAlign(LEFT);
  text(`SCORE ${score}`, 10, 20);
}
```

`findIndex()` returns the position of the first alien touching the shot, or `-1` if there is none. On a hit, the alien and the shot both disappear.

Why not test only the shot's tip? The shot jumps 8 pixels per frame, so a single point could skip over something thin. Here the aliens are 16 pixels tall, so nothing slips through. Keep that in mind if you make shots much faster.

### 5. Winning, losing and playing again

The last piece is a `state` variable. The game only updates while it is `'playing'`:

```javascript sketch=step
let state;

function setup() {
  createCanvas(400, 400);
  noStroke();
  startGame();
}

function startGame() {
  playerX = width / 2 - PLAYER_W / 2;
  shot = null;
  score = 0;
  state = 'playing';
  createAliens();
}

function draw() {
  if (state === 'playing') {
    movePlayer();
    moveShot();
    moveAliens();
    checkHit();
    checkEnd();
  }

  background(0);
  drawPlayer();
  drawShot();
  drawAliens();
  drawScore();
  if (state !== 'playing') drawMessage();
}

function keyPressed() {
  if (state !== 'playing') {
    if (key === 'Enter') startGame();
  } else if (key === ' ' && !shot) {
    shot = { x: playerX + PLAYER_W / 2 - SHOT_W / 2, y: PLAYER_Y - SHOT_H };
  }
}

function checkEnd() {
  if (aliens.length === 0) {
    state = 'won';
  } else if (aliens.some((alien) => alien.y + ALIEN_H >= PLAYER_Y)) {
    state = 'lost';
  }
}

function drawMessage() {
  fill(255, 255, 0);
  textSize(24);
  textAlign(CENTER);
  text(state === 'won' ? 'YOU WIN' : 'GAME OVER', width / 2, height / 2);
  textSize(14);
  text('Press Enter to play again', width / 2, height / 2 + 24);
}
```

Everything that has to be reset lives in `startGame()`, so the first game and every restart begin the same way.

<h2 id="the-full-code">The full code</h2>

Use the left and right arrows to move, space to shoot, and Enter to play again. If the keys do nothing, click the game first.

```javascript sketch=full
const PLAYER_W = 30;
const PLAYER_H = 10;
const PLAYER_Y = 370;
const SHOT_W = 2;
const SHOT_H = 10;
const ALIEN_W = 24;
const ALIEN_H = 16;

let playerX;
let shot;
let aliens;
let alienSpeed;
let score;
let state;

function setup() {
  createCanvas(400, 400);
  noStroke();
  startGame();
}

function startGame() {
  playerX = width / 2 - PLAYER_W / 2;
  shot = null;
  score = 0;
  state = 'playing';
  createAliens();
}

function createAliens() {
  aliens = [];
  alienSpeed = 1;
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 8; col++) {
      aliens.push({ x: 10 + col * 36, y: 40 + row * 28 });
    }
  }
}

function draw() {
  if (state === 'playing') {
    movePlayer();
    moveShot();
    moveAliens();
    checkHit();
    checkEnd();
  }

  background(0);
  drawPlayer();
  drawShot();
  drawAliens();
  drawScore();
  if (state !== 'playing') drawMessage();
}

function keyPressed() {
  if (state !== 'playing') {
    if (key === 'Enter') startGame();
  } else if (key === ' ' && !shot) {
    shot = { x: playerX + PLAYER_W / 2 - SHOT_W / 2, y: PLAYER_Y - SHOT_H };
  }
}

function movePlayer() {
  if (keyIsDown(LEFT_ARROW)) playerX -= 4;
  if (keyIsDown(RIGHT_ARROW)) playerX += 4;
  playerX = constrain(playerX, 0, width - PLAYER_W);
}

function moveShot() {
  if (!shot) return;
  shot.y -= 8;
  if (shot.y + SHOT_H < 0) shot = null;
}

function moveAliens() {
  const atEdge = aliens.some(
    (alien) => alien.x + alienSpeed < 0 || alien.x + ALIEN_W + alienSpeed > width
  );

  if (atEdge) {
    alienSpeed = -alienSpeed;
    for (const alien of aliens) alien.y += 12;
  } else {
    for (const alien of aliens) alien.x += alienSpeed;
  }
}

function rectCollision(x1, y1, w1, h1, x2, y2, w2, h2) {
  return (
    x1 + w1 >= x2 &&
    x1 <= x2 + w2 &&
    y1 + h1 >= y2 &&
    y1 <= y2 + h2
  );
}

function checkHit() {
  if (!shot) return;

  const hit = aliens.findIndex((alien) =>
    rectCollision(shot.x, shot.y, SHOT_W, SHOT_H, alien.x, alien.y, ALIEN_W, ALIEN_H)
  );
  if (hit === -1) return;

  aliens.splice(hit, 1);
  shot = null;
  score += 10;
}

function checkEnd() {
  if (aliens.length === 0) {
    state = 'won';
  } else if (aliens.some((alien) => alien.y + ALIEN_H >= PLAYER_Y)) {
    state = 'lost';
  }
}

function drawPlayer() {
  fill(0, 255, 0);
  rect(playerX, PLAYER_Y, PLAYER_W, PLAYER_H);
}

function drawShot() {
  if (!shot) return;
  fill(255);
  rect(shot.x, shot.y, SHOT_W, SHOT_H);
}

function drawAliens() {
  fill(255);
  for (const alien of aliens) rect(alien.x, alien.y, ALIEN_W, ALIEN_H);
}

function drawScore() {
  fill(255);
  textSize(14);
  textAlign(LEFT);
  text(`SCORE ${score}`, 10, 20);
}

function drawMessage() {
  fill(255, 255, 0);
  textSize(24);
  textAlign(CENTER);
  text(state === 'won' ? 'YOU WIN' : 'GAME OVER', width / 2, height / 2);
  textSize(14);
  text('Press Enter to play again', width / 2, height / 2 + 24);
}
```

## Where to go next

The loop and one collision function are enough for a playable game. Some ideas to keep going:

- Speed the aliens up as their numbers drop, like the original.
- Let the aliens shoot back, and give the player three lives. `rectCollision` works for that too.
- Add shields made of small blocks that break when hit.
- Swap the rectangles for sprites with `loadImage()` and `image()`.

The original slides, in Portuguese, are on [Slides.com](https://slides.com/jaon/deck-d51692).
