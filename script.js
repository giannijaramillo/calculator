let fullOp = ``;
let res = 0;
let isResult = false; 
const operatorRegex = /[+\-x\/^]/;

function handleClick(number) {

    if (isResult) {
        if (!operatorRegex.test(number)) {
            fullOp = ``;
        }
        isResult = false; 
    }

    if (number === '=') {
        calculate();
        return;
    }

    if (number === 'CE') {
        fullOp = ``;
        showNumber(0);
        return;
    }

    if (number === '.') {
        const parts = fullOp.split(operatorRegex);
        const lastNumber = parts[parts.length - 1];
        if (lastNumber.includes('.')) return; 
        if (fullOp === "" || operatorRegex.test(fullOp.slice(-1))) {
            fullOp += "0"; 
        }
    }

    if (operatorRegex.test(number)) {
        if (fullOp === "" && number === '-') {
            fullOp += number;
            showNumber(fullOp);
            return;
        }
        if (fullOp === "") return;

        if (operatorRegex.test(fullOp.slice(-1))) {
            if (number === '-' && !fullOp.endsWith('-')) {
                fullOp += number;
                showNumber(fullOp);
            }
            return;
        }
    }

    if (number === 0 && fullOp === "0") return;

    fullOp += number;
    showNumber(fullOp);
}

function addToHistory(operation, result) {
    const historyList = document.getElementById("history-list");
    const li = document.createElement("li");
    li.innerText = `${operation} = ${result}`;
    
    historyList.prepend(li);
}

function clearHistory() {
    document.getElementById("history-list").innerHTML = "";
}

function calculate() {
    const match = fullOp.match(/^(-?\d+\.?\d*)([+\-x/^])(-?\d+\.?\d*)$/);

    if (!match) return;

    const a = Number(match[1]);
    const op = match[2];
    const b = Number(match[3]);
    let calculationLabel = fullOp; 

    switch (op) {
        case '+': resultValue = a + b; break;
        case '-': resultValue = a - b; break;
        case 'x': resultValue = a * b; break;
        case '^': resultValue = Math.pow(a, b); break;
        case '/': 
            resultValue = b !== 0 ? a / b : "Error"; 
            break;
    }

    if (resultValue !== "Error") {
        resultValue = Math.round(resultValue * 100) / 100;
        addToHistory(calculationLabel, resultValue);
    }

    fullOp = String(resultValue);
    showNumber(resultValue);
    isResult = true;
}

function showNumber(n) {
    document.getElementById("screen").innerHTML = n;
}



