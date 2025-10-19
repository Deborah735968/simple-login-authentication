
    const defaultUsername ="Deborah";
    const defaultPassword ="kiekie24";

const userName =
document.getElementById("username");
const passWord =
document.getElementById("password");
const submitBtn = 
document.getElementById("btn");

submitBtn.addEventListener("click", function(event){
    event.preventDefault();
    if (userName.value != defaultUsername || passWord.value != defaultPassword){
        invalid.innerHTML = "invalid username or password";
        
    }else if(userName.value == defaultUsername && passWord.value == defaultPassword){
     successful.innerHTML = "Login successful";
    }
});
