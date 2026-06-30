console.log("Register JS loaded");

document.getElementById("registerForm")
.addEventListener("submit", function(e){

    console.log("Form Submitted");

    e.preventDefault();

    let name = document.getElementById("name").value;
    let roll = document.getElementById("roll").value;
    let email = document.getElementById("email").value;
    let preference = document.getElementById("preference").value;
    let password = document.getElementById("password").value;
    let confirmPassword =
        document.getElementById("confirmPassword").value;

    let photo =
        document.getElementById("photo").files[0];

    let message =
        document.getElementById("message");

    if(password !== confirmPassword){
        message.innerText =
        "Passwords do not match!";
        return;
    }

    let students =
        JSON.parse(localStorage.getItem("students"))
        || [];

    let existingStudent =
        students.find(student =>
            student.email === email
        );

    if(existingStudent){
        message.innerText =
        "Email already registered!";
        return;
    }

    if(!photo){
    message.innerText =
    "Please select a profile photo.";
    return;
}

    let reader = new FileReader();

    reader.onload = function(e){

        let student = {
            name: name,
            roll: roll,
            email: email,
            password: password,
            preference: preference,
            room: "Not Assigned",
            photo: e.target.result
        };

        students.push(student);

        localStorage.setItem(
            "students",
            JSON.stringify(students)
        );

        alert("Registration Successful!");

        window.location.href =
        "login.html";
    };

    reader.readAsDataURL(photo);

});