function signin(){
    let email = document.getElementById("email").value;
    let password = document.getElementsById("password").value;
    let error = document.getElementsById("error")

    if(email ==="admin" && password ==="12345"){
        alert("Sign In Successful!")
        window.locationhref= "dashboard.html"
    } else{
        error.textcontent = "Invalid Username or Password"
        }
}