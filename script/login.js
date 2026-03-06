console.log('hi');

document.getElementById('login-btn').addEventListener('click', function(){
    //get the mobile number input
    const numberInput = document.getElementById('input-number');
    const contactNumber = numberInput.value;
    console.log(contactNumber);
    //get the pin input
    const inputPin = document.getElementById('input-pin');
    const pin = inputPin.value;
    console.log(pin);
    // match pin & mobile number
    if(contactNumber=="01778874477" && pin=="5555"){
        //true:::>> alert> homepage
        alert('login Success');

        // window.location.replace("/home.html");
        window.location.assign("/home.html");
    }else{
        //false:::>> alert> return
        alert("login Failed");
        return;
    }
    
    

})