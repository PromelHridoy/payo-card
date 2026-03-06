document.getElementById("pay-bill-btn").addEventListener("click", function() {
const billNumber = getValueFromInput("pay-bill-number");
if(billNumber.length != 11){
    alert("Invalid bill number");
    return;
}
const billAmount = getValueFromInput("pay-bill-amount");
const balance = getBalance();
const newBalance = balance - Number(billAmount);
if(newBalance < 0){
    alert("Insufficient balance");
    return;
}
const billPin = getValueFromInput("pay-bill-pin");
if(billPin === "5555"){
    alert("Bill payment successful");
    setBalance(newBalance);

    //1 history container ke dhore niye  ashbo
    const historyContainer = document.getElementById("history-container");
    //2 new div create korbo
    const newTransaction = document.createElement("div");
    //3 new div er moddhe innerHTML add korbo
    newTransaction.innerHTML = `
        <div class="transaction-card p-5 bg-base-100">
            Bill Payment $${billAmount} TAKA Success for bill number ${billNumber} at ${new Date()}
        </div>
    `;
    //4 history container er moddhe new div ta append korbo
    historyContainer.append(newTransaction);
} else {
    alert("Invalid pin number");
}

});