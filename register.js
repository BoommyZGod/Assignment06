window.onload = pageLoad;

function pageLoad(){
    document.getElementById("myRegister").onsubmit = validateForm;
}

function validateForm() {
    var form = document.forms["myRegister"];
    
    var firstName = form["firstname"].value;
    var lastName = form["lastname"].value;
    var gender = form["gender"].value;
    var bDay = form["bday"].value;
    var email = form["email"].value;
    var userName = form["username"].value;
    var password = form["password"].value;
    var rePassword = form["repassword"].value;

    if (!firstName) {
        alert("Please Enter Your Firstname");
        return false;
    } 
    else if (!lastName) {
        alert("Please Enter Your Lastname");
        return false;
    }
    else if (!gender) {
        alert("Please Enter Your Gender");
        return false;
    }
    else if (!bDay) {
        alert("Please Enter Your Birthday");
        return false;
    }
    else if (!email) {
        alert("Please Enter Your Email");
        return false;
    }
    else if (!userName) {
        alert("Please Enter Your Username");
        return false;
    }
    else if (!password) {
        alert("Please Enter Your Password");
        return false;
    }
    if (password !== rePassword) {
        alert("Passwords do not match");
        return false;
    }

    return true;
    
}