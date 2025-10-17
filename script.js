let user={
    email:"user@gmail.com",
    password:"123456"
}

document.querySelector("#userform").addEventListener("submit",function autenticator(event) {
    event.preventDefault()
 
if(this.email.value != user.email){
    document.querySelector(".form1").innerHTML="Incorrect Login credentails"
   
}else if(this.password.value != user.password){
     document.querySelector(".form1").innerHTML="Incorrect Login credentails"
 
}else{
    document.getElementById("form1").innerHTML="Input Login credentials"

}

})

  