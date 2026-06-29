document.getElementById("adminLoginForm")
.addEventListener("submit", function(e){

    e.preventDefault();

    let email =
        document.getElementById("adminEmail").value;

    let password =
        document.getElementById("adminPassword").value;

    if(
        email === "admin@hostel.com" &&
        password === "admin123"
    ){

        localStorage.setItem(
            "adminLoggedIn",
            "true"
        );

        window.location.href =
            "admin.html";
    }
    else{
        document.getElementById("message")
        .innerText =
        "Invalid Admin Credentials";
    }

});