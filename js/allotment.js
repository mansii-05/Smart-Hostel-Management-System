let students = JSON.parse(localStorage.getItem("students")) || [];

let rooms = JSON.parse(localStorage.getItem("rooms")) || [];

let table = document.getElementById("allotmentTable");

displayStudents();

function displayStudents() {
  table.innerHTML = "";

  students.forEach((student, index) => {
    let availableRooms = rooms.filter(
      (room) => room.type === student.preference,
    );

    let options = "";

    availableRooms.forEach((room) => {
      options += `
                <option value="${room.roomNo}">
                    ${room.roomNo}
                </option>
            `;
    });

    table.innerHTML += `

        <tr>

            <td>${student.name}</td>

            <td>${student.preference}</td>

            <td>${student.room}</td>

            <td>
                <div class="allotment-actions">
                    <select id="room${index}">
                        <option>Select Room</option>
                        ${options}
                    </select>
                    <button type="button" onclick="assignRoom(${index})">
                        Assign
                    </button>
                </div>
            </td>

        </tr>

        `;
  });
}

function assignRoom(index){

    let roomNo =
        document.getElementById(
            "room" + index
        ).value;

    if(roomNo === "Select Room"){
        alert("Select a room.");
        return;
    }

    // STEP 14.4
    if(students[index].room !== "Not Assigned"){
        alert("Student already has a room.");
        return;
    }

    let selectedRoom =
        rooms.find(room =>
            room.roomNo === roomNo
        );

    if(selectedRoom.occupied >= selectedRoom.capacity){
        alert("Room is full.");
        return;
    }

    selectedRoom.occupied++;

    students[index].room = roomNo;

    localStorage.setItem(
        "rooms",
        JSON.stringify(rooms)
    );

    localStorage.setItem(
        "students",
        JSON.stringify(students)
    );

    alert("Room assigned successfully.");

    location.reload();
}

function logout() {
  localStorage.removeItem("adminLoggedIn");

  window.location.href = "admin-login.html";
}
