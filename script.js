function validate(){

    var f = document.getElementById("fname").value;
    var l = document.getElementById("lname").value;
    var m = document.getElementById("mobile").value;
    var e = document.getElementById("email").value;
    var p = document.getElementById("password").value;
    var a = document.getElementById("age").value;

    if(f.length < 8 || f.length > 10){
        alert("First Name must be 8 to 10 letters");
        return false;
    }

    if(l.length < 8 || l.length > 10){
        alert("Last Name must be 8 to 10 letters");
        return false;
    }

    if(m.length != 10){
        alert("Mobile Number must be 10 digits");
        return false;
    }

    if(e.indexOf("@") == -1 || e.indexOf(".com") == -1){
        alert("Enter valid Email");
        return false;
    }

    if(p.length < 8 || p.length > 10){
        alert("Password must be 8 to 10 characters");
        return false;
    }

    if(a < 21){
        alert("Age must be above 21");
        return false;
    }

    return true;
}