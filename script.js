const rangeInputEl = document.querySelector("#length");
const outputLengthEl = document.querySelector(".output-length");
const passwordSectionEl = document.querySelector(".password-section");
const overlayEl = document.querySelector(".overlay-message");
const inputSectionEl = document.querySelector(".input-section");
const strengthBoxContainerEl = document.querySelector(".boxes");
const strengthboxes = document.querySelectorAll(".box");
const generatebtn = document.querySelector(".btn--submit");
const copyLogoEl = document.querySelector(".logo--copy");
const outputPasswordEl = document.querySelector(".output-password");
const strengthlabelEl = document.querySelector(".label--level");
//only used by generator function
const uppercaseCheckbox = document.querySelector(".checkbox--uppercase");
const lowercaseCheckbox = document.querySelector(".checkbox--lowercase");
const numbersCheckbox = document.querySelector(".checkbox--numbers");
const symbolsCheckbox = document.querySelector(".checkbox--symbols");

// console.log(inputSectionEl);
let strength = 1;
// ***********  handler helpers ************ //
function resetStrength() {
  strengthboxes.forEach((box) => box.classList.remove("checked"));
}

// *********** event handler ************ //
function handleLengthChange(e) {
  outputLengthEl.textContent = e.target.value;
}
async function copyPassword() {
  const password = outputPasswordEl.textContent;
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
  if (strength <= 2) strengthlabelEl.textContent = "easy";
  else if (strength <= 4) strengthlabelEl.textContent = "medium";
  else if (strength === 5) strengthlabelEl.textContent = "hard";
}

function generatePassword() {
  let sampleSpace = "";
  const lower = "abcdefghijklmnopqrstuvwxyz";
  const upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const numbers = "0123456789";
  const symbols = "!@#$%^&*()_+[]{}<>?";
  const length = +outputLengthEl.textContent;
  outputPasswordEl.textContent = "";
  if (uppercaseCheckbox.classList.contains("checked")) sampleSpace += upper;
  if (lowercaseCheckbox.classList.contains("checked")) sampleSpace += lower;
  if (numbersCheckbox.classList.contains("checked")) sampleSpace += numbers;
  if (symbolsCheckbox.classList.contains("checked")) sampleSpace += symbols;

  if (sampleSpace.length === 0) return;
  let password = "";
  for (let i = 0; i < length; i++) {
    password += sampleSpace.at(Math.floor(Math.random() * sampleSpace.length));
  }
  outputPasswordEl.textContent = password;
}
// *********** event listeners ************ //

rangeInputEl.addEventListener("input", handleLengthChange);
copyLogoEl.addEventListener("click", copyPassword);
inputSectionEl.addEventListener("click", handleCheckbox);
strengthBoxContainerEl.addEventListener("click", handleStrengthChange);
generatebtn.addEventListener("click", generatePassword);
