document.getElementById("add-money-btn").addEventListener("click", function(){
//bank account get
const bankAccount = getValueFromInput("add-money-bank");
// console.log(bankAccount)
if(bankAccount == "Select a Bank"){
    alert("please select a bank");
    return;
}
//get bank account number
const accno = getValueFromInput("add-money-number");
if(accno.length != 11){
    alert("Invalid acc no");
    return;
}

const amount = getValueFromInput("add-money-amount");

const newBalance = getBalance() + Number(amount);

const pin = getValueFromInput("add-money-pin");
if(pin =="5555"){
    alert(`Add Money Success from ${bankAccount} at ${new Date()}`);
    setBalance(newBalance);

    //1 history container ke dhore niye  ashbo
    const historyContainer = document.getElementById("history-container");
    //2 new div create korbo
    const newTransaction = document.createElement("div");
    //3 new div er moddhe innerHTML add korbo
    newTransaction.innerHTML = `
        <div class="transaction-card p-5 bg-base-100">
            Add Money Success from ${bankAccount}, acc-${accno} at ${new Date()}
        </div>
    `;
    //4 history container er moddhe new div ta append korbo
    historyContainer.append(newTransaction);
    
}else{
     alert("Invalid pin");
     return;
}
});