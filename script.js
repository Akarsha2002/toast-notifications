// Buttons
const successBtn = document.querySelector("#success");
const errorBtn = document.getElementById("error");
const invalidBtn = document.querySelector("#invalid");
let toastBox = document.getElementById("toastBox");

// Messages
let successMsg =
  '<i class="fa-solid fa-circle-check"></i> Successfully Submitted';
let errorMsg = '<i class="fa-solid fa-circle-xmark"></i> Please fix the error!';
let invalidMsg =
  '<i class="fa-solid fa-circle-exclamation"></i> Invalid input, Check again';

// Show Messages
const showToast = (msg) => {
  let toast = document.createElement("div"); // creating delete element
  toast.classList.add("toast"); // adding class as 'toast'
  toast.innerHTML = msg; // printing message in html file
  toastBox.appendChild(toast); // add child div element to parent to toastBox

  // check the message contain 'error'
  if (msg.includes("error")) {
    toast.classList.add("error"); // add class 'error'
  }

  // check the message contain 'Invalid'
  else if (msg.includes("Invalid")) {
    toast.classList.add("invalid"); // add class 'invalid'
  }

  // setTimeout function it remove toast element after 6 seconds
  setTimeout(() => toast.remove(), 6000);
};

// adding eventListener for each button
successBtn.addEventListener("click", () => showToast(successMsg));
errorBtn.addEventListener("click", () => showToast(errorMsg));
invalidBtn.addEventListener("click", () => showToast(invalidMsg));
