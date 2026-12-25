let cakes = Number(localStorage.getItem("cakes"));
let bakers = Number(localStorage.getItem("bakers"));

const count = document.querySelector("#count");
const bakerCount = document.querySelector("#bakers");
const cakeButton = document.querySelector("#cake");
const bakerButton = document.querySelector("#baker");

function show() {
  count.textContent = `${cakes} cakes`;
  bakerCount.textContent = `${bakers} bakers`;
  localStorage.setItem("cakes", cakes);
  localStorage.setItem("bakers", bakers);
}

cakeButton.addEventListener("click", () => {
  cakes = cakes + 1;
  show();
});

bakerButton.addEventListener("click", () => {
  if (cakes >= 10) {
    cakes = cakes - 10;
    bakers = bakers + 1;
    show();
  } else {
    alert("Not enough cakes!");
  }
});

setInterval(() => {
  cakes = cakes + bakers;
  show();
}, 1000);

show();
