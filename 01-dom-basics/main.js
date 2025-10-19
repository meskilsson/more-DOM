// TODO: Select elements by ID (heading, message, color, size, apply)
// const heading = ...
// const message = ...
// const colorInput = ...
// const sizeInput = ...
// const applyBtn = ...

// TODO: On page load, set an instructional message in #message

// TODO: Add a click event listener to the Apply button
// - Read colorInput.value
// - Read Number(sizeInput.value)
// - Set heading.style.color and heading.style.fontSize accordingly
// - Update message.textContent to confirm the change

const heading = document.getElementById('heading');
const message = document.getElementById('message');
const colorInput = document.getElementById('color');
const sizeInput = document.getElementById('size');
const applyBtn = document.getElementById('apply');
const rowCont = document.querySelector('.row');


message.textContent = "Please pick a color and size";

applyBtn.addEventListener('click', (e) => {
    let color = colorInput.value;
    let number = Number(sizeInput.value);
    console.log(number);
    heading.style.color = color;
    heading.style.fontSize = number + 'px';
    message.textContent = `You changed color to ${color} and size to ${number} px`;

});

