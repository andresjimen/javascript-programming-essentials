function groceryTracker(amount1, amount2, amount3) {
    let total = amount1 + amount2 + amount3;
    return total;
}

function calculateTotal() {
    let amount1 = parseFloat(document.getElementById("grocery1").value);
    let amount2 = parseFloat(document.getElementById("grocery2").value);
    let amount3 = parseFloat(document.getElementById("grocery3").value);

    if (isNaN(amount1) || isNaN(amount2) || isNaN(amount3) ||
    amount1 < 0 || amount2 < 0 || amount3 < 0) {

    document.getElementById("result").innerText =
        "Please enter valid grocery amounts.";

    return;
}

    let total = groceryTracker(amount1, amount2, amount3);
    document.getElementById("result").innerText = `The total grocery amount is: $${total.toFixed(2)}`;
}

