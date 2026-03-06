document.getElementById("send-money-btn").addEventListener("click", function(){
    const sendMoneyNumber = getValueFromInput("transfer-number");
    if(sendMoneyNumber.length != 11){
        alert("Invalid account number");
        return;
    }

    const sendMoneyAmount = getValueFromInput("transfer-amount");

    const balance = getBalance();

    const newBalance = balance - Number(sendMoneyAmount);
    if(newBalance < 0){
        alert("Insufficient balance");
        return;
    }

    const sendMoneyPin = getValueFromInput("transfer-pin");

    if(sendMoneyPin === "5555"){
        alert("send money successful");
        setBalance(newBalance);

        //1 history container ke dhore niye  ashbo
        const historyContainer = document.getElementById("history-container");
        //2 new div create korbo
        const newTransaction = document.createElement("div");
        //3 new div er moddhe innerHTML add korbo
        newTransaction.innerHTML = `
            <div class="transaction-card p-5 bg-base-100">
                Send Money $${sendMoneyAmount} TAKA Success to ${sendMoneyNumber} at ${new Date()}
            </div>
        `;
        //4 history container er moddhe new div ta append korbo
        historyContainer.append(newTransaction);
    } else {
        alert("Invalid pin number");
    }
});