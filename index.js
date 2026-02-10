let secretNumber = Math.floor(Math.random() * 10) + 1;
let chances = 3;

while (chances > 0) {
  let userGuess = prompt(
    "1 se 10 ke beech number guess karo\nChances left: " + chances
  );

  if (userGuess == secretNumber) {
    alert("Sahi guess! Tum jeet gaye! Ab Mithai Khilao ");
    break;
  } 
  else if (userGuess > secretNumber) {
    alert("Is sa chhota number hai");
} 
else {
      alert("Is sa bara number hai");
  }

  chances--;
}

if (chances == 0) {
  alert("Game Over! Sahi number tha: " + secretNumber);
}
