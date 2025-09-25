// user registeration
function register() {
    let uname=username.value
    let acno=accountno.value
    let pswd=password.value

    console.log(uname, acno, pswd);
    
    accDetails= {
        uname,
        acno,
        pswd,
        balance: 0
    }

    if (acno in localStorage) {
        alert('User already registered')
    }
    else {
        localStorage.setItem(acno, JSON.stringify(accDetails))
        alert('Registeration successfull')
        window.location="./login.html";
    }
}

// login
function login(){
    acno= login_acno.value
    pswd= login_pswd.value

    if(acno in localStorage){
        accDetails= JSON.parse(localStorage.getItem(acno))
        if(pswd == accDetails.pswd){
            alert('Login successfull')
            window.location="./home.html"
        }
        else{
            alert("Incorrect password")
        }
    }
    else{
        alert("Invalid account number")
    }
}


// deposit
let amnt = 0;
// let withdraw = 0;
let totalBalance = 0;

function deposit(){
    acno = deposit_acno.value
    amnt = deposit_amnt.value
    amnt=Math.floor(amnt);

    if (acno in localStorage) {
        accDetails= JSON.parse(localStorage.getItem(acno));
        if(acno==accDetails.acno && amnt <= 0) {
            alert("value cannot be empty or negative")
        }

        else {
            accDetails.balance += amnt
            localStorage.setItem(acno, JSON.stringify(accDetails))

            alert("Deposit successful")
            document.getElementById("balance_amnt").innerHTML=`<div class="text-dark" style="font-weight:600">Your Current Balance ${accDetails.balance} </div>`;
        }
    }
    else {
        alert("Incorrect account number")
    }
}

// withdraw
function withdraw(){
    amnt=withdraw_amnt.value;
    acno=withdraw_acno.value;
    amnt= Math.floor(amnt);
    
    if(acno in localStorage){
        accDetails=JSON.parse(localStorage.getItem(acno));
        if(acno==accDetails.acno && amnt <= 0){
            alert("Please enter the amount")
        } else if ( amnt > accDetails.balance){
            alert("Insufficient balance!")
        } else{

            alert("withdrawal amount: " + amnt)

            accDetails.balance -= amnt;
            alert("Withdrawal successful")
            localStorage.setItem(acno, JSON.stringify(accDetails));
            
            document.getElementById("withdraw_bal").innerHTML=`<div class="text-dark" style="font-weight:600">Your Current Balance ${accDetails.balance} </div>`;
     
        }
    } else{
        alert("Fill all the fields");
    }
   
}


function logout() {
    localStorage.clear()
    window.location="./index.html";
}