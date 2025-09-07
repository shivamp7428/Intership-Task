// Change Button Color
document.getElementById("colorBtn").addEventListener("click", function () {
  const colors = ["#ff5733", "#33ff57", "#3357ff", "#f39c12", "#9b59b6"];
  const randomColor = colors[Math.floor(Math.random() * colors.length)];
  this.style.backgroundColor = randomColor;
  this.innerText = "Wow! Color Changed ";
});

// Greeting Based on Time
document.getElementById("greetBtn").addEventListener("click", function () {
  const hour = new Date().getHours();
  let greeting = "";

  if (hour < 12) {
    greeting = " Good Morning!";
  } else if (hour < 18) {
    greeting = " Good Afternoon!";
  } else {
    greeting = " Good Evening!";
  }

  document.getElementById("greetMsg").innerText = greeting;
});

// Mini Calculator
document.getElementById("calcBtn").addEventListener("click", function () {
  const num1 = parseFloat(document.getElementById("num1").value);
  const num2 = parseFloat(document.getElementById("num2").value);

  if (isNaN(num1) || isNaN(num2)) {
    document.getElementById("result").innerText = " Please enter valid numbers!";
    return;
  }

  const sum = num1 + num2;
  document.getElementById("result").innerText = ` Result: ${sum}`;
});
