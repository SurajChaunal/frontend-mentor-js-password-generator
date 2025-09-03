const rangeInputEl = document.querySelector("#length");
const outputLengthEl = document.querySelector(".output-length");
const passwordSectionEl = document.querySelector(".password-section");
const overlayEl = document.querySelector(".overlay-message");
const inputSectionEl = document.querySelector(".input-section");
const strengthBoxContainerEl = document.querySelector(".boxes");
const strengthboxes = document.querySelectorAll(".box");
const generatebtn = document.querySelector(".btn--submit");
// console.log(inputSectionEl);
let strength = 1;
// ***********  handler helpers ************ //
function resetStrength() {
  strengthboxes.forEach((box) => box.classList.remove("checked"));
}

// *********** event handler ************ //
function handleLengthChange(e) {
  console.log(e.target.value);
  outputLengthEl.textContent = e.target.value;
}
async function copyPassword(e) {
  const password = passwordSectionEl.textContent;
  console.log(password);
  await navigator.clipboard.writeText(password);
  overlayEl.style.display = "block";
  setTimeout(() => {
    overlayEl.style.display = "none";
  }, 2000);
}
function handleCheckbox(e) {
  if (!e.target.classList.contains("checkbox")) return;

  e.target.classList.toggle("checked");
}

function handleStrengthChange(e) {
  if (!e.target.classList.contains("box")) return;
  strength = +e.target.dataset.strength;
  resetStrength();
  for (let i = 0; i < strength; i++) {
    strengthboxes[i].classList.add("checked");
  }
}

function generatePassword() {
  console.log("generating password");
}
// *********** event listeners ************ //

rangeInputEl.addEventListener("input", handleLengthChange);
passwordSectionEl.addEventListener("click", copyPassword);
inputSectionEl.addEventListener("click", handleCheckbox);
strengthBoxContainerEl.addEventListener("click", handleStrengthChange);
generatebtn.addEventListener("click", generatePassword);
