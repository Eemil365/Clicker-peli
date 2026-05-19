let points = 0;
let clickValue = 1;
let passiveIncome = 0;

const pointsElement = document.getElementById("points");
const clickValueElement = document.getElementById("clickValue");
const passiveIncomeElement = document.getElementById("passiveIncome");
const redBall = document.getElementById("redBall");

function updateDisplay() {
  pointsElement.textContent = points;
  clickValueElement.textContent = clickValue;
  passiveIncomeElement.textContent = passiveIncome;
}

redBall.addEventListener("click", () => {
  points += clickValue;
  updateDisplay();

  redBall.style.transform = "scale(0.95)";
  setTimeout(() => {
    redBall.style.transform = "scale(1)";
  }, 100);
});

function buyUpgrade(cost, value, type) {
  if (points >= cost) {
    points -= cost;
    if (type === "click") {
      clickValue += value;
    } else {
      passiveIncome += value;
    }
    updateDisplay();
  }
}

setInterval(() => {
  if (passiveIncome > 0) {
    points += passiveIncome;
    updateDisplay();
  }
}, 1000);

updateDisplay();