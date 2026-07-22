/* ============================================
   BMI Calculator — Logic
   Handles input validation, the BMI formula,
   category lookup, and updating the UI
   (including the spectrum bar's position marker).
   ============================================ */

// --- DOM references ---
const form = document.getElementById('bmi-form');
const heightInput = document.getElementById('height');
const weightInput = document.getElementById('weight');
const heightError = document.getElementById('height-error');
const weightError = document.getElementById('weight-error');
const resetBtn = document.getElementById('reset-btn');

const resultSection = document.getElementById('result');
const bmiValueEl = document.getElementById('bmi-value');
const bmiCategoryEl = document.getElementById('bmi-category');
const spectrumMarker = document.getElementById('spectrum-marker');

// Realistic bounds used only to catch empty/garbage/typo input
const HEIGHT_MIN_CM = 50;
const HEIGHT_MAX_CM = 300;
const WEIGHT_MIN_KG = 10;
const WEIGHT_MAX_KG = 500;

// The visual range the spectrum bar represents.
const SCALE_MIN = 15;
const SCALE_MAX = 40;

// Standard WHO BMI categories
const BMI_CATEGORIES = [
  { upperLimit: 18.5, label: 'Underweight', className: 'category--underweight' },
  { upperLimit: 25, label: 'Normal', className: 'category--normal' },
  { upperLimit: 30, label: 'Overweight', className: 'category--overweight' },
  { upperLimit: Infinity, label: 'Obese', className: 'category--obese' },
];

// --- Events ---
form.addEventListener('submit', (event) => {
  event.preventDefault(); // don't let the browser reload the page
  handleCalculate();
});

resetBtn.addEventListener('click', handleReset);

function handleCalculate() {
  clearErrors();

  const heightRaw = heightInput.value.trim();
  const weightRaw = weightInput.value.trim();

  const height = Number(heightRaw);
  const weight = Number(weightRaw);

  const isHeightValid = validateField(heightRaw, height, HEIGHT_MIN_CM, HEIGHT_MAX_CM, heightInput, heightError, 'height');
  const isWeightValid = validateField(weightRaw, weight, WEIGHT_MIN_KG, WEIGHT_MAX_KG, weightInput, weightError, 'weight');

  if (!isHeightValid || !isWeightValid) {
    hideResult();
    return;
  }

  // --- The BMI formula ---
  const heightInMetres = height / 100;
  const bmi = weight / (heightInMetres * heightInMetres);

  showResult(bmi);
}

// Validates one field, shows an error and returns false if invalid
function validateField(rawValue, numericValue, min, max, inputEl, errorEl, fieldName) {
  if (rawValue === '') {
    setFieldError(inputEl, errorEl, `Please enter your ${fieldName}.`);
    return false;
  }

  if (Number.isNaN(numericValue)) {
    setFieldError(inputEl, errorEl, `${capitalize(fieldName)} must be a valid number.`);
    return false;
  }

  if (numericValue < min || numericValue > max) {
    setFieldError(inputEl, errorEl, `Enter a ${fieldName} between ${min} and ${max}.`);
    return false;
  }

  return true;
}

function getCategory(bmi) {
  return BMI_CATEGORIES.find((category) => bmi < category.upperLimit);
}

// --- UI updates ---
function showResult(bmi) {
  const category = getCategory(bmi);

  bmiValueEl.textContent = bmi.toFixed(2); // rounded to 2 decimal places
  bmiCategoryEl.textContent = category.label;
  bmiCategoryEl.className = `result__badge ${category.className}`; // colour-codes the badge

  updateSpectrumMarker(bmi);

  resultSection.hidden = false;
  restartAnimation(resultSection, 'show');
}

/* Slides the marker along the spectrum bar to match the BMI,
clamped so it always stays within the visible track.*/
function updateSpectrumMarker(bmi) {
  const clamped = Math.min(Math.max(bmi, SCALE_MIN), SCALE_MAX);
  const percent = ((clamped - SCALE_MIN) / (SCALE_MAX - SCALE_MIN)) * 100;
  spectrumMarker.style.left = `${percent}%`;
}

function hideResult() {
  resultSection.hidden = true;
  resultSection.classList.remove('show');
}

function setFieldError(inputEl, errorEl, message) {
  errorEl.textContent = message;
  inputEl.classList.add('input--invalid');
  restartAnimation(inputEl.parentElement, 'field--invalid');
}

function clearErrors() {
  [heightError, weightError].forEach((el) => (el.textContent = ''));
  [heightInput, weightInput].forEach((el) => {
    el.classList.remove('input--invalid');
    el.parentElement.classList.remove('field--invalid');
  });
}

function handleReset() {
  form.reset();
  clearErrors();
  hideResult();
  heightInput.focus();
}


function restartAnimation(el, className) {
  el.classList.remove(className);
  void el.offsetWidth; // forces the browser to reflow before we re-add it
  el.classList.add(className);
}

function capitalize(word) {
  return word.charAt(0).toUpperCase() + word.slice(1);
}