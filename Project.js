let balance = 65;
// this thing was helped by google
// also, this is the connector center where js codes get sent into the id's where it belongs also (const value never changes)
const amountInput = document.getElementById("amountInput");
const balanceDisplay = document.getElementById("currentBalance");
const errorMessage = document.getElementById("errorMessage");
const creditBtn = document.getElementById("creditBtn");
const debitBtn = document.getElementById("debitBtn");

function handleTransaction(type) {
    let inputAmount = Number(amountInput.value);
    if (amountInput.value === "") {
        errorMessage.textContent = "Please enter amount";
    } else if (inputAmount <= 0) {
        errorMessage.textContent = "Please enter amount greater than 0";
    } else {
        errorMessage.textContent = "";
        if (type === "credit") {
            balance += inputAmount;
        } else if (type === "debit") {
            if (inputAmount > balance) {
                errorMessage.textContent = "bro ur broke";
            }
            else {
                balance -= inputAmount;
                balanceDisplay.textContent = balance;
                amountInput.value = "";
            }
        }
        balanceDisplay.textContent = balance;
        amountInput.value = "";
    }
}

creditBtn.addEventListener("click", () => handleTransaction("credit"));
debitBtn.addEventListener("click", () => handleTransaction("debit"));