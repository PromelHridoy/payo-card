document.getElementById("cashout-btn").addEventListener("click", function(){
    const cashOutNumber = getValueFromInput("cashout-number");
    
        if(cashOutNumber.length !== 11){
        alert("Invalid Number");
        return;
    };

    const cashOutAmount = getValueFromInput("cashout-amount");
    console.log(cashOutAmount);

    // const balanceElement = document.getElementById("balance");
    // const balance = balanceElement.innerText;
    // console.log(balance);
    const currentBalance = getBalance();

    // const newBalance = Number(balance) - Number(cashOutAmount);
    const newBalance = currentBalance - Number(cashOutAmount);
    console.log(newBalance);
    if(newBalance < 0){
        alert("Invalid balance");
        return;
    }
    const pin = getValueFromInput("cashout-pin");
        if(pin === "5555"){
        alert("cash out successful");
        // balanceElement.innerText = newBalance;

        // document.getElementById("balance").innerText = newBalance;
        setBalance(newBalance);
        
        //1 history container ke dhore niye  ashbo
        const historyContainer = document.getElementById("history-container");
        //2 new div create korbo
        const newTransaction = document.createElement("div");
        //3 new div er moddhe innerHTML add korbo
        newTransaction.innerHTML = `
            <div class="transaction-card p-5 bg-base-100">
                Cash Out $${cashOutAmount} TAKA Success to ${cashOutNumber} at ${new Date()}
            </div>
        `;
        //4 history container er moddhe new div ta append korbo
        historyContainer.append(newTransaction);
        
    }else{
        alert("Invalid Pin");
        return;
    }
});


// document.getElementById("cashout-btn").addEventListener("click", function(){
//     //get the agent number & validate
//     const cashoutNumberInput = document.getElementById("cashout-number");
//     const cashoutNumber = cashoutNumberInput.value; 
//     console.log(cashoutNumber);

//     if(cashoutNumber.length != 11){
//         alert("Invalid Agent Number");
//         return;
//     }

//     //get the amonut 

//     const cashoutAmountInput = document.getElementById("cashout-amount");
//     const cashoutAmount = cashoutAmountInput.value;
//     console.log(cashoutAmount);

//     //get the Current Balance , validate , convert to number
//     const balanceElement = document.getElementById("balance");
//      const currentBalance = balanceElement.innerText;
//     console.log(currentBalance);
//     //Calculate new Balance 
//     const newBalance = Number(currentBalance) - Number(cashoutAmount);
    

//     if(newBalance < 0) {
//         alert("Invalid Amount");
//         return
//     }


//     //Get the Pin and verify
//     const cashOutPinInput = document.getElementById("cashout-pin");
//     const cashOutPin = cashOutPinInput.value;
//     if(cashOutPin === "5555"){
//         //true:: show an alert> set Balance
//         alert("Cash Out Successful");
//         console.log(newBalance);
//         balanceElement.innerText = newBalance;
//     }else{
//          //false:: show an error alert > return
//          alert("Invalid Pin");
//         return
//     }
//     // console.log(cashoutPin);
// });



// document.getElementById("cashout-btn").addEventListener("click", function(){
//     const cashOutNumberInput = document.getElementById("cashout-number");
//     const cashOutNumber = cashOutNumberInput.value;
//     console.log(cashOutNumber);

//     if(cashOutNumber.length != "11"){
//         alert("Invalid Number");
//         return;
//     }

//     const cashOutAmountInput = document.getElementById("cashout-amount");
//     const cashOutAmount = cashOutAmountInput.value;
//     console.log(cashOutAmount);

//     const balanceElement = document.getElementById("balance");
//     const balance = balanceElement.innerText;
//     console.log(balance);

//     const newBalance = Number(balance) - Number(cashOutAmount);
//     console.log(newBalance);
//     if(newBalance < 0){
//         alert("Invalid balance");
//         return;
//     }

//     const cashOutPinInput = document.getElementById("cashout-pin");
//     const cashOutPin = cashOutPinInput.value;
//     if(cashOutPin == "5555"){
//         alert("cash out successful");
//         balanceElement.innerText = newBalance;
//     }else{
//         alert("Invalid Pin");
//         return;
//     }
// })