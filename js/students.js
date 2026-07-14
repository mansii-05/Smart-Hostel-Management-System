if (localStorage.getItem("adminLoggedIn") !== "true") {
    window.location.href = "admin-login.html";
}

let students = JSON.parse(localStorage.getItem("students")) || [];
let table = document.getElementById("studentTable");

displayStudents();

function displayStudents() {
    table.innerHTML = "";

    students.forEach(function(student, index) {
        table.innerHTML += `
            <tr>
                <td><img src="${student.photo}" width="60" alt="${student.name}'s profile photo"></td>
                <td>${student.name}</td>
                <td>${student.roll}</td>
                <td>${student.email}</td>
                <td>${student.preference}</td>
                <td>${student.room || "Not Allotted"}</td>
                <td>
                    <div class="student-actions">
                        <button class="btn-secondary" onclick="editStudentRoom(${index})">Edit Room</button>
                        <button class="btn-danger" onclick="deleteStudent(${index})">Delete</button>
                    </div>
                </td>
            </tr>
        `;
    });
}

function editStudentRoom(index) {
    const student = students[index];
    const rooms = JSON.parse(localStorage.getItem("rooms")) || [];

    if (rooms.length === 0) {
        alert("Add rooms before assigning a student.");
        return;
    }

    const roomChoices = rooms.map(room => room.roomNo).join(", ");
    const selectedRoomNo = prompt(
        `Enter a room number for ${student.name}. Existing rooms: ${roomChoices}`,
        student.room && student.room !== "Not Assigned" ? student.room : ""
    );

    if (selectedRoomNo === null) return;

    const newRoom = rooms.find(room => String(room.roomNo) === selectedRoomNo.trim());
    if (!newRoom) {
        alert("Please enter a valid room number.");
        return;
    }

    if (String(newRoom.roomNo) === String(student.room)) return;

    const newRoomOccupied = Number(newRoom.occupied ?? newRoom.occupancy ?? 0);
    if (newRoom.capacity && newRoomOccupied >= Number(newRoom.capacity)) {
        alert("This room is already full.");
        return;
    }

    const previousRoom = rooms.find(room => String(room.roomNo) === String(student.room));
    if (previousRoom) {
        previousRoom.occupied = Math.max(0, Number(previousRoom.occupied ?? previousRoom.occupancy ?? 0) - 1);
    }

    newRoom.occupied = newRoomOccupied + 1;
    student.room = newRoom.roomNo;

    localStorage.setItem("rooms", JSON.stringify(rooms));
    localStorage.setItem("students", JSON.stringify(students));

    const currentStudent = JSON.parse(localStorage.getItem("currentStudent"));
    if (currentStudent?.email === student.email) {
        localStorage.setItem("currentStudent", JSON.stringify(student));
    }

    displayStudents();
    alert("Room reassigned successfully.");
}

function deleteStudent(index) {
    const confirmDelete = confirm("Are you sure you want to delete this student?");

    if (confirmDelete) {
        students.splice(index, 1);
        localStorage.setItem("students", JSON.stringify(students));
        displayStudents();
    }
}

function logout() {
    localStorage.removeItem("adminLoggedIn");
    window.location.href = "admin-login.html";
}
