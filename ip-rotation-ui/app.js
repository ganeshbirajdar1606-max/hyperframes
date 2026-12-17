const routes = [
  { address: "203.0.113.24", location: "Amsterdam, NL" },
  { address: "203.0.113.58", location: "Toronto, CA" },
  { address: "203.0.113.91", location: "Frankfurt, DE" },
  { address: "203.0.113.104", location: "Singapore, SG" },
];

const stateLabel = document.querySelector("#state-label");
const stateBadge = document.querySelector(".connection-state");
const addressLabel = document.querySelector("#ip-address");
const locationLabel = document.querySelector("#location-name");
const countdownLabel = document.querySelector("#countdown");
const toggleButton = document.querySelector("#toggle-button");
const rotateButton = document.querySelector("#rotate-button");

let active = false;
let routeIndex = 0;
let secondsRemaining = 60;
let timerId;

function render() {
  const minutes = String(Math.floor(secondsRemaining / 60)).padStart(2, "0");
  const seconds = String(secondsRemaining % 60).padStart(2, "0");
  stateLabel.textContent = active ? "Demo running" : "Paused";
  stateBadge.classList.toggle("is-running", active);
  addressLabel.textContent = routes[routeIndex].address;
  locationLabel.textContent = routes[routeIndex].location;
  countdownLabel.textContent = active
    ? `${minutes}:${seconds}`
    : "--:--";
  toggleButton.textContent = active ? "Pause rotation" : "Start rotation";
  toggleButton.setAttribute("aria-pressed", String(active));
}

function rotateDemoRoute() {
  routeIndex = (routeIndex + 1) % routes.length;
  secondsRemaining = 60;
  render();
}

function stopTimer() {
  window.clearInterval(timerId);
  timerId = undefined;
}

function startTimer() {
  stopTimer();
  timerId = window.setInterval(() => {
    secondsRemaining -= 1;
    if (secondsRemaining <= 0) {
      rotateDemoRoute();
    } else {
      render();
    }
  }, 1000);
}

toggleButton.addEventListener("click", () => {
  active = !active;
  if (active) {
    secondsRemaining = 60;
    startTimer();
  } else {
    stopTimer();
  }
  render();
});

rotateButton.addEventListener("click", rotateDemoRoute);

render();
