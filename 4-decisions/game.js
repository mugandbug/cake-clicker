let cakes = 0;
let bakers = 0;

const count = document.querySelector("#count");
const bakerCount = document.querySelector("#bakers");
const cakeButton = document.querySelector("#cake");
const bakerButton = document.querySelector("#baker");

cakeButton.addEventListener("click", () => {
  cakes = cakes + 1;
  count.textContent = `${cakes} cakes`;
});

bakerButton.addEventListener("click", () => {
  if (cakes >= 10) {
    cakes = cakes - 10;
    bakers = bakers + 1;
    count.textContent = `${cakes} cakes`;
    bakerCount.textContent = `${bakers} bakers`;
  } else {
    alert("Not enough cakes!");
  }
});
