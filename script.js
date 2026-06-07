function login(){

    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    if(username === "giraffe" && password === "1516"){
        window.location.href = "message.html";
    }
    else{
        document.getElementById("error").innerHTML = "❌ Wrong Username or Password";
    }

}