// Get references to elements
const textContainer = document.getElementById('text-container');
const colorBox = document.getElementById('colorbox');
const colorChangeBtn = document.getElementById('colorchange');
const fontSizeSlider = document.getElementById('fontsize');
const fontSizeDisplay = document.getElementById('fontsize-display');
const italicBtn = document.getElementById('italic');
const underlineBtn = document.getElementById('underline');
const boldBtn = document.getElementById('bold');
const fontFamilySelect = document.getElementById('list');
const getStyleBtn = document.getElementById('getstyle');
const cssPropsDisplay = document.getElementById('css-props');

// Color change functionality
colorChangeBtn.addEventListener('click', function () {
    const color = colorBox.value.trim();
    if (color) {
        textContainer.style.color = color;
    }
});

// Font size slider functionality
fontSizeSlider.addEventListener('input', function () {
    const fontSize = this.value + 'px';
    textContainer.style.fontSize = fontSize;
    fontSizeDisplay.textContent = fontSize;
});

// Bold button functionality
boldBtn.addEventListener('click', function () {
    if (textContainer.style.fontWeight === 'bold') {
        textContainer.style.fontWeight = 'normal';
        this.classList.remove('active');
    } else {
        textContainer.style.fontWeight = 'bold';
        this.classList.add('active');
    }
});

// Italic button functionality
italicBtn.addEventListener('click', function () {
    if (textContainer.style.fontStyle === 'italic') {
        textContainer.style.fontStyle = 'normal';
        this.classList.remove('active');
    } else {
        textContainer.style.fontStyle = 'italic';
        this.classList.add('active');
    }
});

// Underline button functionality
underlineBtn.addEventListener('click', function () {
    if (textContainer.style.textDecoration === 'underline') {
        textContainer.style.textDecoration = 'none';
        this.classList.remove('active');
    } else {
        textContainer.style.textDecoration = 'underline';
        this.classList.add('active');
    }
});

// Font family dropdown functionality
fontFamilySelect.addEventListener('change', function () {
    textContainer.style.fontFamily = this.value;
});

// Get CSS functionality
getStyleBtn.addEventListener('click', function () {
    let cssText = '';

    // Get current styles, using defaults if not set
    const currentColor = textContainer.style.color || 'black';
    const currentFontSize = textContainer.style.fontSize || '55px';
    const currentFontFamily = textContainer.style.fontFamily || 'sans-serif';
    const currentFontWeight = textContainer.style.fontWeight || 'normal';
    const currentFontStyle = textContainer.style.fontStyle || 'normal';
    const currentTextDecoration = textContainer.style.textDecoration || 'none';

    cssText += `color: ${currentColor}; `;
    cssText += `font-size: ${currentFontSize}; `;
    cssText += `font-family: ${currentFontFamily}; `;
    cssText += `font-weight: ${currentFontWeight}; `;
    cssText += `font-style: ${currentFontStyle}; `;
    cssText += `text-decoration: ${currentTextDecoration}; `;

    cssPropsDisplay.textContent = cssText;
});