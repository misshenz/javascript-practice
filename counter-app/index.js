let increaseBtn = document.querySelector(".increase-btn-ctn");
let decreaseBtn = document.querySelector(".decrease-btn-ctn");
let resetBtn = document.querySelector(".reset-btn-ctn");

increaseBtn.addEventListener("click", increaseCount);
decreaseBtn.addEventListener("click", decreaseCount);
resetBtn.addEventListener("click", resetCount);

let counter = 0;
let counterCtn = document.querySelector(".count-ctn");
function increaseCount() {
  counter++;
  counterCtn.textContent = counter;
  console.log(counter);
}
function decreaseCount() {
  counter--;
  counterCtn.textContent = counter;
  console.log(counter);
}
function resetCount() {
  counter = 0;
  counterCtn.textContent = counter;
  console.log(counter);
}
