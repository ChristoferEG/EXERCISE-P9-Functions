function move() {
  console.log("Move forward");
}
function turn () {
  console.log("Turn right");
}

function move3() {
  move();
  move();
  move();
}

function turnAround() {
  turn();
  turn();
}

function turnLeft() {
  turnAround();
  turn();
}

move3();
turnAround();
move3();
turnLeft();
move3();
turnLeft();
move();
turnAround();
move();
