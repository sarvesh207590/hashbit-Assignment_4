//Write your code here
function createDiv(width, height, text) {
    // Create a new div element
    const newDiv = document.createElement('div');


    newDiv.style.width = width + 'px';
    newDiv.style.height = height + 'px';


    newDiv.textContent = text;


    const container = document.getElementById('container');
    container.appendChild(newDiv);
}


// Do not change this code
Window.createDiv = createDiv;

// createDiv("200px", "300px", "hi my name is sarvesh")
