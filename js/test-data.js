// ==========================================
// TEST DATA INITIALIZATION SCRIPT
// Initialize sample data in LocalStorage for testing
// Run this in browser console or add script tag to a page
// ==========================================

function initializeTestData() {
    console.log("Initializing test data for HostelHub...");

    // Clear existing data
    localStorage.clear();

    // ========== STUDENTS ==========
    let students = [
        {
            id: "STU001",
            name: "Raj Patel",
            email: "raj.patel@hostel.com",
            password: "password123",
            phone: "9876543210",
            room: "101",
            block: "A",
            enrollmentDate: "01/08/2024",
            photo: "https://via.placeholder.com/150?text=Raj+Patel",
            preference: "AC"
        },
        {
            id: "STU002",
            name: "Priya Singh",
            email: "priya.singh@hostel.com",
            password: "password123",
            phone: "9876543211",
            room: "202",
            block: "B",
            enrollmentDate: "15/07/2024",
            photo: "https://via.placeholder.com/150?text=Priya+Singh",
            preference: "Non-AC"
        },
        {
            id: "STU003",
            name: "Arjun Verma",
            email: "arjun.verma@hostel.com",
            password: "password123",
            phone: "9876543212",
            room: "103",
            block: "A",
            enrollmentDate: "22/07/2024",
            photo: "https://via.placeholder.com/150?text=Arjun+Verma",
            preference: "AC"
        }
    ];

    localStorage.setItem("students", JSON.stringify(students));
    console.log("✓ Students initialized:", students.length);

    // ========== NOTICES ==========
    let notices = [
        {
            id: "NOTICE001",
            title: "Maintenance Schedule",
            content: "Water maintenance scheduled on Friday 7 PM to 9 PM. Please plan accordingly.",
            date: new Date().toLocaleDateString()
        },
        {
            id: "NOTICE002",
            title: "New WiFi Network",
            content: "New WiFi network 'HostelHub-Guest' is now available with improved speed.",
            date: new Date().toLocaleDateString()
        },
        {
            id: "NOTICE003",
            title: "Visiting Hours Updated",
            content: "New visiting hours: 2 PM to 6 PM on weekdays, 10 AM to 8 PM on weekends.",
            date: new Date().toLocaleDateString()
        }
    ];

    localStorage.setItem("notices", JSON.stringify(notices));
    console.log("✓ Notices initialized:", notices.length);

    // ========== COMPLAINTS ==========
    let complaints = [
        {
            id: "complaint_1704067200000",
            studentEmail: "raj.patel@hostel.com",
            studentName: "Raj Patel",
            roomNumber: "101",
            category: "Electrical",
            title: "Bulb not working in room",
            description: "The main ceiling bulb in my room stopped working 3 days ago. Please replace it.",
            date: "01/01/2024",
            status: "Resolved",
            notes: "Bulb replaced on 02/01/2024"
        },
        {
            id: "complaint_1704153600000",
            studentEmail: "priya.singh@hostel.com",
            studentName: "Priya Singh",
            roomNumber: "202",
            category: "Internet",
            title: "WiFi connection unstable",
            description: "WiFi keeps disconnecting. Please check the router in my block.",
            date: "02/01/2024",
            status: "In Progress",
            notes: "Router checked, firmware update in progress"
        },
        {
            id: "complaint_1704240000000",
            studentEmail: "arjun.verma@hostel.com",
            studentName: "Arjun Verma",
            roomNumber: "103",
            category: "Plumbing",
            title: "Water leakage from tap",
            description: "The bathroom tap is leaking water continuously.",
            date: "03/01/2024",
            status: "Pending",
            notes: ""
        },
        {
            id: "complaint_1704326400000",
            studentEmail: "raj.patel@hostel.com",
            studentName: "Raj Patel",
            roomNumber: "101",
            category: "Cleaning",
            title: "Corridor not cleaned",
            description: "Common corridor outside my room hasn't been cleaned for a week.",
            date: "04/01/2024",
            status: "In Progress",
            notes: "Cleaning scheduled for tomorrow"
        }
    ];

    localStorage.setItem("complaints", JSON.stringify(complaints));
    console.log("✓ Complaints initialized:", complaints.length);

    // ========== FEES ==========
    let fees = [
        {
            id: "FEE001",
            studentEmail: "raj.patel@hostel.com",
            description: "Room Rent - January 2024",
            amount: 5000,
            status: "Paid",
            dueDate: "31/12/2023"
        },
        {
            id: "FEE002",
            studentEmail: "raj.patel@hostel.com",
            description: "Room Rent - February 2024",
            amount: 5000,
            status: "Pending",
            dueDate: "31/01/2024"
        },
        {
            id: "FEE003",
            studentEmail: "priya.singh@hostel.com",
            description: "Room Rent - January 2024",
            amount: 4000,
            status: "Paid",
            dueDate: "31/12/2023"
        },
        {
            id: "FEE004",
            studentEmail: "priya.singh@hostel.com",
            description: "Room Rent - February 2024",
            amount: 4000,
            status: "Pending",
            dueDate: "31/01/2024"
        },
        {
            id: "FEE005",
            studentEmail: "arjun.verma@hostel.com",
            description: "Room Rent - January 2024",
            amount: 5500,
            status: "Paid",
            dueDate: "31/12/2023"
        }
    ];

    localStorage.setItem("fees", JSON.stringify(fees));
    console.log("✓ Fees initialized:", fees.length);

    // ========== PAYMENTS ==========
    let payments = [
        {
            id: "PAY001",
            studentEmail: "raj.patel@hostel.com",
            amount: 5000,
            method: "Online",
            date: "28/12/2023",
            description: "Payment for Room Rent - January 2024"
        },
        {
            id: "PAY002",
            studentEmail: "priya.singh@hostel.com",
            amount: 4000,
            method: "Cheque",
            date: "25/12/2023",
            description: "Payment for Room Rent - January 2024"
        },
        {
            id: "PAY003",
            studentEmail: "arjun.verma@hostel.com",
            amount: 5500,
            method: "Cash",
            date: "20/12/2023",
            description: "Payment for Room Rent - January 2024"
        }
    ];

    localStorage.setItem("payments", JSON.stringify(payments));
    console.log("✓ Payments initialized:", payments.length);

    // ========== ROOMS ==========
    let rooms = [
        {
            id: "ROOM101",
            roomNumber: "101",
            block: "A",
            capacity: 2,
            occupancy: 2,
            students: ["STU001", "STU004"],
            floor: 1,
            type: "AC"
        },
        {
            id: "ROOM202",
            roomNumber: "202",
            block: "B",
            capacity: 3,
            occupancy: 1,
            students: ["STU002"],
            floor: 2,
            type: "Non-AC"
        },
        {
            id: "ROOM103",
            roomNumber: "103",
            block: "A",
            capacity: 2,
            occupancy: 1,
            students: ["STU003"],
            floor: 1,
            type: "AC"
        }
    ];

    localStorage.setItem("rooms", JSON.stringify(rooms));
    console.log("✓ Rooms initialized:", rooms.length);

    // ========== ADMIN LOGIN ==========
    localStorage.setItem("adminName", "Admin Panel");
    localStorage.setItem("adminEmail", "admin@hostel.com");
    console.log("✓ Admin data initialized");

    console.log("\n✅ All test data initialized successfully!");
    console.log("\n📝 Test User Credentials:");
    console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
    console.log("Student 1:");
    console.log("  Email: raj.patel@hostel.com");
    console.log("  Password: password123");
    console.log("\nStudent 2:");
    console.log("  Email: priya.singh@hostel.com");
    console.log("  Password: password123");
    console.log("\nStudent 3:");
    console.log("  Email: arjun.verma@hostel.com");
    console.log("  Password: password123");
    console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");
}

// Run the initialization
initializeTestData();
