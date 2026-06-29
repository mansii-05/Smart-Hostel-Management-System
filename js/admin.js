if(localStorage.getItem("adminLoggedIn") !== "true"){
    window.location.href = "admin-login.html";
}

if(localStorage.getItem("adminLoggedIn") !== "true"){
    window.location.href = "login.html";
}

let students =
    JSON.parse(localStorage.getItem("students"))
    || [];

document.getElementById("studentCount")
.innerText = students.length;

function logout(){

    localStorage.removeItem("adminLoggedIn");

    window.location.href =
        "admin-login.html";
}