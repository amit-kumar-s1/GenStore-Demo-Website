function loginFormValidation(){
    let userName = document.getElementById("Username").value;
    let password = document.getElementById("password").value;
    let userNameRegex = /^[A-Za-z0-9@. ]+$/
    let passwordRegex = /^[A-Za-z0-9@$& ]+$/

    if(userName == "" || password == ""){
        alert("Please fill up all details.");
        return false;
    }

    if(!userNameRegex.test(userName)){
        alert("Please enter correct email.");
        return false;
    }


    alert("Successfully Loged in.")
    return true;
}