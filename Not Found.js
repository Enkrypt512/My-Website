let Error_Box = document.querySelector(".error-box");

function Place_Error_Box() {
  let margin = 20;
  let maxX = Math.max(margin, window.innerWidth - Error_Box.offsetWidth - margin);
  let maxY = Math.max(margin, window.innerHeight - Error_Box.offsetHeight - margin);

  Error_Box.style.position = "fixed";
  Error_Box.style.left = `${margin + Math.random() * (maxX - margin)}px`;
  Error_Box.style.top = `${margin + Math.random() * (maxY - margin)}px`;
}

Place_Error_Box();
