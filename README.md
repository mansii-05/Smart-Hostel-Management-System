# 🌿 HostelHub – Smart Hostel Management System

A modern web-based **Hostel Management System** built using **HTML, CSS, JavaScript, and LocalStorage** to simplify hostel administration and improve communication between hostel administrators and students.

HostelHub digitizes everyday hostel operations such as student management, room allocation, fee management, complaints, notices, and profile management through separate **Admin** and **Student** portals.

---

# 📌 Project Features

## 👨‍💼 Admin Module

### Dashboard

* Hostel statistics overview
* Total Students
* Total Rooms
* Occupied Rooms
* Available Rooms
* Complaints Summary
* Notices Summary

### Student Management

* Add new students
* Edit student details
* Delete student records
* Upload student profile photographs
* View complete student list

### Room Management

* Create hostel rooms
* Edit room details
* Delete rooms
* View room occupancy

### Room Allotment

* Allocate rooms to students
* Remove room allotment
* Automatic occupancy updates

### Fee Management

* Set common Hostel Fee
* Set common Mess Fee
* View payment status of every student
* Track paid and pending payments

### Complaint Management

* View student complaints
* Update complaint status
* Resolve complaints

### Notice Management

* Create hostel notices
* Publish notices
* Students receive notices instantly

---

# 👨‍🎓 Student Module

### Student Dashboard

* Welcome Dashboard
* Room Details
* Complaint Summary
* Latest Notices
* Pay Fees option

### Profile

Students can:

* View profile
* Edit personal information
* Upload profile picture
* Update room preference

### Fees

Students can:

* View Hostel Fee
* View Mess Fee
* View Total Amount
* View Payment Status
* Simulate fee payment
* Designed for future payment gateway integration

### Complaints

Students can:

* Register complaints
* Track complaint status

### Notices

Students can:

* View all notices published by the administrator

---

# 💻 Technologies Used

* HTML5
* CSS3
* JavaScript (ES6)
* LocalStorage API
* FileReader API
* Responsive Web Design

---

# ✨ Major Functionalities

* Separate Admin & Student Login
* Student CRUD Operations
* Room CRUD Operations
* Room Allotment System
* Fee Management System
* Complaint Management
* Notice Management
* Profile Image Upload
* Dynamic Dashboard
* Responsive User Interface
* LocalStorage Data Persistence

---

# 📂 Project Structure

```text
HostelHub/

│── index.html
│── login.html
│── admin-login.html
│── admin.html
│── students.html
│── add-student.html
│── admin-rooms.html
│── allotment.html
│── admin-fees.html
│── fees.html
│── profile.html
│── complaints.html
│── notices.html
│
├── css/
│
├── js/
│
├── images/
│
└── README.md
```

---

# 🗄 Data Storage

Currently the project uses **Browser LocalStorage** instead of a backend database.

Stored Data includes:

* Students
* Rooms
* Room Allotments
* Fee Settings
* Student Payments
* Notices
* Complaints
* Login Sessions

---

# 🔄 Application Workflow

```text
Admin Login
      │
      ▼
Dashboard
      │
 ┌────┼───────────────┐
 │    │               │
 ▼    ▼               ▼
Students   Rooms   Notices
 │
 ▼
Room Allotment
 │
 ▼
Fee Settings
 │
 ▼
Student Dashboard
 │
 ▼
Fee Payment
 │
 ▼
Payment Status Updated
 │
 ▼
Admin Dashboard Updates
```

---

# 🎯 Learning Outcomes

This project demonstrates practical implementation of:

* DOM Manipulation
* CRUD Operations
* LocalStorage
* Event Handling
* JavaScript Objects & Arrays
* Responsive Design
* File Upload using FileReader
* Dynamic Data Rendering
* Role-Based Authentication
* Modular Frontend Development

---

# 🚀 Future Enhancements

* Node.js Backend
* MongoDB / MySQL Integration
* Razorpay / Stripe Payment Gateway
* Email Notifications
* Attendance Management
* Visitor Management
* Leave Management
* QR Code Based Hostel Entry
* Analytics Dashboard
* Report Generation
* Role-Based Access Control
* Cloud Image Storage


# 👩‍💻 Developed By

**Mansi Kumari Singh**


# 📄 License

This project is developed for educational and learning purposes as part of vocational training and academic coursework.

---

⭐ If you found this project helpful, consider giving this repository a star.
