// Load rooms or empty array
let rooms = JSON.parse(localStorage.getItem("rooms")) || [];

// Render rooms
function displayRooms(){
    let doubleRoomList = document.getElementById("doubleRoomList");
    let tripleRoomList = document.getElementById("tripleRoomList");
    doubleRoomList.innerHTML = "";
    tripleRoomList.innerHTML = "";

    const sortedRooms = rooms
        .map((room, index) => ({ room, index }))
        .sort((a, b) => String(a.room.roomNo).localeCompare(
            String(b.room.roomNo),
            undefined,
            { numeric: true, sensitivity: "base" }
        ));

    sortedRooms.forEach(({ room, index }) => {
        const roomCard = `
            <div class="room-card">
                <h3>Room ${room.roomNo}</h3>
                <p>Type: ${room.type}</p>
                <p>Occupied: ${room.occupied}/${room.capacity}</p>
                <button onclick="removeRoom(${index})">Remove</button>
            </div>
        `;

        if (room.type === "Triple") {
            tripleRoomList.innerHTML += roomCard;
        } else {
            doubleRoomList.innerHTML += roomCard;
        }
    });
}

displayRooms();

// Add room
function addRoom(){

    let roomNo = document.getElementById("roomNo").value;
    let roomType = document.getElementById("roomType").value;

    if(roomNo === ""){
        alert("Enter room number");
        return;
    }

    let newRoom = {
    roomNo: roomNo,
    type: roomType,
    capacity:
        roomType === "Double" ? 2 : 3,
    occupied: 0
    } ;

    rooms.push(newRoom);
    localStorage.setItem("rooms", JSON.stringify(rooms));

    displayRooms();

    document.getElementById("roomNo").value = "";
}

// Remove room
function removeRoom(index){
     if(!confirm("Delete this room?")){
        return;
    }

    let deletedRoom =
        rooms[index].roomNo;

    let students =
        JSON.parse(
            localStorage.getItem("students")
        ) || [];

    students.forEach(student => {

        if(student.room === deletedRoom){

            student.room = "Not Assigned";

        }

    });

    localStorage.setItem(
        "students",
        JSON.stringify(students)
    );

    rooms.splice(index, 1);

    localStorage.setItem(
        "rooms",
        JSON.stringify(rooms)
    );

    displayRooms();
}
