let Clock = document.getElementById("clock");

function Update_Clock() {
  Clock.textContent = new Date().toLocaleTimeString([], {
    hour: "numeric",
    minute: "2-digit"
  });
}

Update_Clock();
window.setInterval(Update_Clock, 30000);
