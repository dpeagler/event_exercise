const inputTxt = document.getElementById("color-input")
const form = document.getElementById("color-form")
const newBoxBtn = document.getElementById("new-box-button")
const containerDiv = document.getElementById("box-container")

let currentColor = "black";


form.addEventListener("submit", function(e) {
    e.preventDefault();
    currentColor = inputTxt.value;
    inputTxt.value = "";
})

// Click event for the NEw box button
newBoxBtn.addEventListener("click", function(e) {
    createBox();
});

// Click event for the NEw box button
window.addEventListener("keypress", function(e) {
    if (e.key.toLowerCase() !== "n") {
        console.log("inside condition")
        return;
    }

   if (document.activeElement === inputTxt) return;

    createBox();
});

// Create Box
function createBox(color) {
    const box = document.createElement('div');
    box.classList.add('box');
    box.style.backgroundColor = color || currentColor;
    containerDiv.append(box);
}