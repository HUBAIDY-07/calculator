let display = document.getElementById("display");
var result_section = document.getElementById('result-section');
function appendNumber(num) {
    display.textContent += parseInt(num);
}

function appendOperator(op) {
    display.textContent += op;
}
function calculateResult(){
    let result = eval(display.textContent);
    result_section.textContent = result;
}
function clearInputs(){
    display.textContent = "";
    result_section.textContent = "";
}
function deleteValue(){
    var value = display.textContent;
    var new_value = value.slice(0, -1);
    display.textContent = new_value;
}