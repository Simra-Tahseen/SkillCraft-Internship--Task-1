const tempInput = document.getElementById('temp-input');
const unitSelect = document.getElementById('unit-select');
const result1Val = document.getElementById('result-1-val');
const result1Lbl = document.getElementById('result-1-lbl');
const result2Val = document.getElementById('result-2-val');
const result2Lbl = document.getElementById('result-2-lbl');

function updateConversion() {
    const val = parseFloat(tempInput.value);
    
    // Trigger smooth micro-animations on text change
    result1Val.classList.remove('pop-animation');
    result2Val.classList.remove('pop-animation');
    void result1Val.offsetWidth; // Force CSS reflow to restart animation
    result1Val.classList.add('pop-animation');
    result2Val.classList.add('pop-animation');

    if (isNaN(val)) {
        result1Val.innerText = "--";
        result2Val.innerText = "--";
        return;
    }

    const currentUnit = unitSelect.value;

    if (currentUnit === 'C') {
        const f = (val * 9/5) + 32;
        const k = val + 273.15;
        
        result1Val.innerText = `${f.toFixed(2)} °F`;
        result1Lbl.innerText = "Fahrenheit";
        
        result2Val.innerText = `${k.toFixed(2)} K`;
        result2Lbl.innerText = "Kelvin";
    } 
    else if (currentUnit === 'F') {
        const c = (val - 32) * 5/9;
        const k = c + 273.15;
        
        result1Val.innerText = `${c.toFixed(2)} °C`;
        result1Lbl.innerText = "Celsius";
        
        result2Val.innerText = `${k.toFixed(2)} K`;
        result2Lbl.innerText = "Kelvin";
    } 
    else if (currentUnit === 'K') {
        const c = val - 273.15;
        const f = (c * 9/5) + 32;
        
        result1Val.innerText = `${c.toFixed(2)} °C`;
        result1Lbl.innerText = "Celsius";
        
        result2Val.innerText = `${f.toFixed(2)} °F`;
        result2Lbl.innerText = "Fahrenheit";
    }
}

// Attach Event Listeners
tempInput.addEventListener('input', updateConversion);
unitSelect.addEventListener('change', updateConversion);

// Perform initial run
updateConversion();
