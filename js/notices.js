let notices =
    JSON.parse(
        localStorage.getItem("notices")
    ) || [];

displayNotices();

function addNotice(){

    let text =
        document.getElementById(
            "noticeText"
        ).value;

    if(text === ""){
        alert("Enter notice.");
        return;
    }

    notices.push(text);

    localStorage.setItem(
        "notices",
        JSON.stringify(notices)
    );

    document.getElementById(
        "noticeText"
    ).value = "";

    displayNotices();
}

function displayNotices(){

    let list =
        document.getElementById(
            "noticeList"
        );

    list.innerHTML = "";

    notices.forEach((notice, index) => {

        list.innerHTML += `

        <div class="room-card">

            <p>${notice}</p>

            <button onclick="deleteNotice(${index})">
                Delete
            </button>

        </div>

        `;
    });
}

function deleteNotice(index){

    notices.splice(index, 1);

    localStorage.setItem(
        "notices",
        JSON.stringify(notices)
    );

    displayNotices();
}

function logout(){

    localStorage.removeItem(
        "adminLoggedIn"
    );

    window.location.href =
        "admin-login.html";
}