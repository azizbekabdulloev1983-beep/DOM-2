let root = document.querySelector("#root");

for (let i = 1; i <= 690; i++){
  let block = document.createElement("div");

let root = document.querySelector("#root");

  block.classList.add("block");

  block.addEventListener("mouseover", () => {
    block.style.background = randomColor();
  });

  block.addEventListener("mouseleave", () => {
    setTimeout(() => {
      block.style.background = "gray";
    }, 2000);
  });

  root.append(block); 
}

function randomColor() {
  let letters = '0123456789ABCDEF';
  let color = '#';
  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
}