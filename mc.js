const mobs = ["Creeper", "Skeleton", "Zombie"]

// Wait for DOM to load before accessing elements
document.addEventListener('DOMContentLoaded', function() {
  const gamepage = document.getElementById("gamepage");
  const mobImage = document.getElementById("img");
  const counter = document.getElementById("counter");
  const Wowthattookawhilebutatleastudidit = document.getElementById("Wowthattookawhilebutatleastudidit")
  const startButton = document.getElementById("startButton")
  const title = document.getElementById("title")

  
  // Hide game page initially
  gamepage.style.display = "none";
  
  // Make elements globally accessible
  window.gamepage = gamepage;
  window.mobImage = mobImage;
  window.counter = counter;
});

function pageload() {
  if (window.gamepage) {
    window.gamepage.style.display = "none";
    window.Wowthattookawhilebutatleastudidit.style.display = "none"
  }
}
var randomNumber = Math.floor(Math.random() * mobs.length);
var mobChosen = mobs[randomNumber]
var questionsDone = mobs.length;
var pixelation = 10;
function startgame() {
  window.startButton.style.display = "none"
  window.Wowthattookawhilebutatleastudidit.style.display = "none"
  window.gamepage.style.display = "block";
  window.mobImage.src = `mc.img/${mobChosen}.png`
  mobs.forEach((mob) => {
    const option = document.createElement("option");
    option.value = mob;
    document.getElementById("options").appendChild(option)
  })
}
function submitGuess(event) {
  event.preventDefault()
  const input = document.getElementById("myInput").value
  if (input === "") {
    return; // Don't process empty input
  }
  if (input === mobChosen) {
    pixelation=25
    window.mobImage.style.setProperty("--pixelate",`${pixelation}px`)
    if (questionsDone===1) {
        gameOver()
    }
    questionsDone--
    randomNumber = Math.floor(Math.random() * mobs.length);
    mobChosen = mobs[randomNumber]
    window.mobImage.src = `mc.img/${mobChosen}.png`
    document.getElementById("myInput").value = "" 
    window.counter.innerText = `Mobs Left: ${questionsDone}/${mobs.length}`
  }
  else {
    document.getElementById("myInput").value = "" 
    pixelation -= 3
    window.mobImage.style.setProperty("--pixelate",`${pixelation}px`)
  }
}
function gameOver() {
    document.getElementById("options").innerHTML=""
    window.title.style.display = "none"
    window.startButton.style.display = "block"
    window.gamepage.style.display = "none";
    window.Wowthattookawhilebutatleastudidit.style.display="block "
}