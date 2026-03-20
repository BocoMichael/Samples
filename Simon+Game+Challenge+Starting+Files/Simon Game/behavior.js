var buttonColours = ["red", "blue", "green", "yellow"];
var randomChosenColours;
var gamePattern = [];
var level = 0;
var userClickedPattern = [];

// Click event
$(".btn").click(function () {
  var classes = $(this).attr("class").split(" ");
  var secondClass = classes[1];
  console.log(secondClass);
  userClicked(secondClass);
  checkAnswer(userClickedPattern.length-1);
});

// Checks what is clicked, pushing it in an array, playing sound and animating
function userClicked(buttons) {
  switch (buttons) {
    case "green":
      playSound("sounds/green.mp3");
      userClickedPattern.push(buttons);
      Press(buttons);
      break;

    case "blue":
      playSound("sounds/blue.mp3");
      userClickedPattern.push(buttons);
      Press(buttons);

      break;

    case "red":
      playSound("sounds/red.mp3");
      userClickedPattern.push(buttons);
      Press(buttons);

      break;

    case "yellow":
      playSound("sounds/yellow.mp3");
      userClickedPattern.push(buttons);
      Press(buttons);

      break;
  }
}

//playing sounds
function playSound(sound) {
  var audio = new Audio(sound);
  audio.play();
}

//Animation when clicked
function Press(color) {
  $("." + color).addClass("pressed");
  setTimeout(function () {
    $(".btn").removeClass("pressed");
  }, 100);
}

//function for generating a random color sequence
function nextSequence() {
  var randomNumber = Math.floor(Math.random() * 4);
  console.log(randomNumber);
  randomChosenColours = buttonColours[randomNumber];
  gamePattern.push(randomChosenColours);
  $("." + randomChosenColours)
    .fadeOut(100)
    .fadeIn(100);

  level++;
  $("h1").text("Level " + level);
}

//Detecting keyboard pressed (Start of game)
var hasStarted = false;

$(document).keydown(function (event) {
  var keyPressed = event.key;

  if (hasStarted === false) {
    if (keyPressed === "a") {
      hasStarted = true;
      nextSequence();
    }
  } else {
    nextSequence();
  }
});



function checkAnswer(currentLevel) {
  if (userClickedPattern[currentLevel] === gamePattern[currentLevel]) {
    console.log("success");

    if (userClickedPattern.length === gamePattern.length) {
      setTimeout(function () {
        nextSequence();
        userClickedPattern = [];
      }, 1000);
  
    }

  } else {
    console.log("wrong");
    $("body").addClass("game-over ");
    setTimeout(function () {
      $("body").removeClass("game-over")
    }, 100);
    playSound("sounds/wrong.mp3");
    $("h1").text("Game Over! Press any key to Restart!");
    userClickedPattern = [];
    gamePattern = [];
    level = 0;
    

  }
}
