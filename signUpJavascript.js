function signUpFormValidation(){
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let phoneNumber = document.getElementById("phonenumber").value;
    let password = document.getElementById("Password").value;
    let confirmPassword = document.getElementById("ConfirmPassword").value;

    let nameRegex = /^[A-Za-z ]+$/
    let phoneNumberRegex = /^[0-9+ ]+$/
    let emailRegex = /^[A-Za-z0-9@. ]+$/

    if(name == "" || email == "" || phoneNumber == "" || password == "" || confirmPassword == "" ){
        alert("Please fill up all details.");
        return false;
    }

    if(password != confirmPassword){
        alert("Password incorrect! please enter same password.");
        return false;
    }

    if(!nameRegex.test(name)){
        alert("Name Only contains [A-Z, a-z].");
        return false;
    }

    if(!phoneNumberRegex.test(phoneNumber)){
        alert("Phone Number Only conatains [0-9].");
        return false;
    }

    if( phoneNumber.length() < 10 && phoneNumber.length() > 10){
        alert("Phone Number Only conatains 10-digit.");
        return false;
    }

    if(!emailRegex.test(email)){
        alert("Enter correct email.");
        return false;
    }

    alert("Successfully loged in.");
    return true;


}