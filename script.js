const greeting = document.getElementById("greeting");
const enterName = document.getElementById("btn");

function getHour() {
  const hour = new Date();
  return hour.getHours();
}

function getGreetingText(hour) {
  if (hour >= 5 && hour <= 11) {
    return "Good Morning";
  } else if (hour >= 12 && hour <= 16) {
    return "Good Afternoon";
  } else if (hour >= 17 && hour <= 20) {
    return "Good Evening";
  } else {
    return "Good Night";
  }
}

function showGreeting(greetingText, userName) {
  greeting.innerHTML = greetingText + " " + userName + "!";
  enterName.innerHTML = "Change your name";
}

enterName.onclick = function() {
  const userName = prompt("Please enter your name:");
  const time = getHour();
  const greetingText = getGreetingText(time);
  showGreeting(greetingText, userName);
}