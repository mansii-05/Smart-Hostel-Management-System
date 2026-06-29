// login Page 
document.getElementById("loginForm").addEventListener("submit", function(e){

    e.preventDefault();

    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    let students =
    JSON.parse(localStorage.getItem("students"))
    || [];

let foundStudent =
    students.find(student =>
        student.email === username &&
        student.password === password
    );

if(foundStudent){

    localStorage.setItem(
        "loggedIn",
        "true"
    );

    localStorage.setItem(
        "currentStudent",
        JSON.stringify(foundStudent)
    );

    window.location.href =
    "dashboard.html";
}
else{
    document.getElementById("message")
    .innerText =
    "Invalid Email or Password";
}

});



/* 
//local storage
document.getElementById("loginForm").addEventListener("submit", function(e){

    e.preventDefault();

    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    if(username === "student" && password === "1234"){

        localStorage.setItem("loggedIn", "true");

        window.location.href = "dashboard.html";
    }
    else{
        document.getElementById("message").innerText =
        "Invalid username or password";
    }
}); */