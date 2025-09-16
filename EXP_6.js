let operation = null; 

function setOperator(op) {
    operation = op;   
    calculate();      
}

function calculate() {
    const num1 = parseFloat(document.getElementById("num1").value);
    const num2 = parseFloat(document.getElementById("num2").value);
    let result;

    if (isNaN(num1) || isNaN(num2)) {
        result = "⚠️ Please enter valid numbers.";
    } else {
        switch (operation) {
            case "+": result = num1 + num2; break;
            case "-": result = num1 - num2; break;
            case "*": result = num1 * num2; break;
            case "/":
                result = (num2 !== 0) ? (num1 / num2) : "❌ Cannot divide by zero.";
                break;
            case "%":
                result = (num2 !== 0) ? (num1 % num2) : "❌ Cannot perform modulus by zero.";
                break;
            case "^": result = Math.pow(num1, num2); break;
            default: result = "⚠️ Select an operator.";
        }
    }

    document.getElementById("res").innerText = result; // ✅ show result
}
