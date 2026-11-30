let form=document.querySelector(".register-card form");
form.addEventListener("submit",function(e)
{
    e.preventDefault();
    let name=document.getElementById("name").value.trim();
    let email=document.getElementById("email").value.trim();
    let username=document.getElementById("username").value.trim();
    let pass=document.getElementById("pass").value.trim();
    let confirm=document.getElementById("confirm").value.trim();

    if(pass.length<8)
    {
        alert("Password must be at least 8 characters!");
        return;

    }
    if(pass!==confirm)
    {
        alert("Passwords do not match!");
        return;

    }
    let users=JSON.parse(localStorage.getItem("users")) || [];
    let exit=users.find(function(u){
        return u.email===email || u.username===username;

    });
    if(exit)
    {
        alert("Email or Username already exists!");
        return;

    }
    let newuser={name: name, email:email,username:username,pass:pass};
    users.push(newuser);
    localStorage.setItem("users",JSON.stringify(users));
    alert("Account created successfully!");
    window.location.href="login.html";


});