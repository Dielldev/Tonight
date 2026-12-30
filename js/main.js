document.getElementById("ticketCount").textContent = getTickets().length;

const bellBtn = document.getElementById("bellBtn");
const bellBox = document.getElementById("bellBox");

bellBtn.addEventListener("click", function () {
  bellBox.classList.toggle("show");
});

document.addEventListener("click", function (e) {
  if (!bellBox.contains(e.target) && !bellBtn.contains(e.target)) {
    bellBox.classList.remove("show");
  }
});

let alerts = JSON.parse(localStorage.getItem("alerts")) || { happy: true, singers: false, concerts: true };

const switches = document.querySelectorAll("[data-alert]");

switches.forEach(function (box) {
  box.checked = alerts[box.dataset.alert];

  box.addEventListener("change", function () {
    alerts[box.dataset.alert] = box.checked;
    localStorage.setItem("alerts", JSON.stringify(alerts));
  });
});
