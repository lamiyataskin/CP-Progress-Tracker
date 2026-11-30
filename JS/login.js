let form=document.querySelector(".login-form");
form.addEventListener("submit",function(e)
{
    e.preventDefault();
    let email=document.getElementById("email").value.trim();
    let pass=document.getElementById("pass").value;
    let users=JSON.parse(localStorage.getItem("users")) || [] ;
    let user=users.find(function(u) 
    {
        return u.email===email &&  u.pass===pass;

    });


    if(user) 
    {
        localStorage.setItem("loginuser",JSON.stringify(user));
        alert("Login Successful!");
        let profile=JSON.parse(localStorage.getItem("profileData"));
        if(profile && profile.username) 
        {
            window.location.href="dashboard.html";
        } 
        else 
        {
            window.location.href="edit-profile.html";
        }

    }
    else
    {
        alert("Invalid Email or Password!");

    }

    
});
