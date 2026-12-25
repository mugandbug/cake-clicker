let cakes = 0;

const count = document.querySelector("#count");
const cakeButton = document.querySelector("#cake");

cakeButton.addEventListener("click", () => {
  cakes = cakes + 1;
  count.textContent = `${cakes} cakes`;
});
