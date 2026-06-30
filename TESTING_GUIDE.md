# HostelHub Setup & Testing Guide

## 🚀 Quick Start

### Step 1: Open the Project
1. Navigate to the project folder in VS Code
2. Open the project in a web browser (use Live Server extension or Python's http.server)

### Step 2: Initialize Test Data
1. Open browser console (F12)
2. Go to any page and run:
   ```javascript
   // Add this to page if test-data.js not loaded
   const script = document.createElement('script');
   script.src = 'js/test-data.js';
   document.head.appendChild(script);
   ```
3. Or add this to any HTML page temporarily:
   ```html
   <script src="./js/test-data.js"></script>
   ```

### Step 3: Test Student Login
1. Go to `login.html`
2. Use these credentials:
   - **Email**: raj.patel@hostel.com
   - **Password**: password123
3. Click Login

---

## 📋 Testing Checklist

### ✅ Navigation Testing
- [ ] Click "Dashboard" → Should navigate to dashboard.html
- [ ] Click "My Profile" → Should navigate to profile.html
- [ ] Click "Notices" → Should navigate to notices.html
- [ ] Click "Complaints" → Should navigate to complaints.html
- [ ] Click "Fees" → Should navigate to fees.html
- [ ] Active menu item should be highlighted (green background)
- [ ] Topbar should display logged-in student name
- [ ] Topbar should display student's profile photo

### ✅ Dashboard (📊) Page
- [ ] Shows 4 summary cards: Room, Pending Fees, Complaints, Notices
- [ ] Latest Notice section displays the most recent notice
- [ ] Room number shows "101" (for Raj Patel)
- [ ] Pending Fees calculation is correct
- [ ] Complaints count is accurate
- [ ] All navigation links work from this page

### ✅ Profile (👤) Page
- [ ] Shows current student's information
- [ ] Profile photo displays correctly
- [ ] "Edit Profile" button shows form
- [ ] Can edit Name, Phone, and Photo URL
- [ ] Changes save to LocalStorage
- [ ] Topbar updates with new name after save
- [ ] Cancel button hides the form without saving

### ✅ Notices (📢) Page
- [ ] Displays all notices from LocalStorage
- [ ] Shows notice title and content
- [ ] Shows notice date
- [ ] Multiple notices appear in list
- [ ] Empty state shows when no notices exist

### ✅ Complaints (🛠) Page
- [ ] Form has Category, Title, and Description fields
- [ ] Validation shows error if fields are empty
- [ ] Can submit a complaint
- [ ] Success notification appears after submission
- [ ] Form clears after submission
- [ ] Submitted complaint appears in "My Complaints" section
- [ ] Status badge shows as "Pending" (yellow)
- [ ] Can see all own complaints (Raj's complaints for Raj's account)
- [ ] Only shows complaints for logged-in student

### ✅ Fees (💰) Page
- [ ] Shows total fees amount (₹5000 + ₹4000 = ₹9000 for Raj)
- [ ] Shows paid fees amount (₹5000 for January 2024)
- [ ] Shows pending fees amount (₹4000 for February 2024)
- [ ] Fee breakdown table shows all fees
- [ ] Status badges show "Paid" (green) and "Pending" (yellow)
- [ ] Payment history shows completed payments
- [ ] Displays payment method and date

### ✅ Admin Complaint Management (🛠 Admin)
- [ ] Navigate to `admin-complaints.html`
- [ ] Table shows all complaints (should show 4)
- [ ] Can search by student name (type "Raj")
- [ ] Can search by email (type "priya.singh")
- [ ] Can search by complaint title
- [ ] Status filter works (try "Pending", "Resolved")
- [ ] Category filter works (try "Electrical")
- [ ] Click "View" button opens modal with complaint details
- [ ] Modal shows all complaint information
- [ ] Can change status in modal dropdown
- [ ] Can add admin notes
- [ ] "Update Status" button saves changes
- [ ] Change is reflected in student's complaint (if logged back in)

### ✅ Topbar Updates
On each page, verify:
- [ ] Shows "Welcome, {StudentName} 👋"
- [ ] Displays profile photo
- [ ] Updates when profile is edited
- [ ] Updates when navigating between pages
- [ ] Correctly shows different student for different login

### ✅ Responsive Design
On desktop (test in DevTools):
- [ ] Sidebar on left, content on right
- [ ] Sidebar highlighted nav item visible
- [ ] Cards grid responsively
- [ ] Tables show all columns

On tablet (900px - 1200px):
- [ ] Sidebar still visible
- [ ] Two column layouts become single column

On mobile (600px):
- [ ] Sidebar stacks properly
- [ ] Content is readable
- [ ] Forms are touch-friendly
- [ ] Buttons are easily clickable

### ✅ Notifications
- [ ] Success notification appears after submitting complaint
- [ ] Error notification appears if form validation fails
- [ ] Notification auto-dismisses after 3 seconds
- [ ] Notification appears at bottom-right

### ✅ Logout
- [ ] Click "Logout" button
- [ ] Redirects to login page
- [ ] LocalStorage "loggedIn" is cleared
- [ ] Cannot access student pages without logging in again

### ✅ LocalStorage Persistence
- [ ] Submit a complaint
- [ ] Refresh the page
- [ ] Complaint still appears
- [ ] Edit profile
- [ ] Refresh the page
- [ ] Changes persist
- [ ] Change status in admin panel
- [ ] Log back in as student
- [ ] Status change is visible

---

## 🐛 Debugging Tips

### View LocalStorage
```javascript
// View all data
console.table(JSON.parse(localStorage.getItem("complaints")));
console.table(JSON.parse(localStorage.getItem("students")));
console.table(JSON.parse(localStorage.getItem("fees")));

// Clear and reset data
localStorage.clear();
// Then reload test-data.js
```

### Check Active Elements
```javascript
// View current logged-in student
console.log(JSON.parse(localStorage.getItem("currentStudent")));

// Check if login is active
console.log(localStorage.getItem("loggedIn"));
```

### Verify Functions Loaded
```javascript
// Check if utils functions exist
console.log(typeof getCurrentStudent);
console.log(typeof initPage);
console.log(typeof logout);
console.log(typeof showNotification);
```

### Network/CSS Issues
If styles don't load:
1. Check DevTools Network tab
2. Verify CSS files are correctly linked: `<link rel="stylesheet" href="./css/common.css">`
3. Check for 404 errors
4. Hard refresh browser (Ctrl+Shift+R or Cmd+Shift+R)

### JavaScript Errors
1. Open DevTools Console (F12)
2. Look for red error messages
3. Check that utils.js is loaded before other scripts
4. Verify script order:
   ```html
   <script src="./js/utils.js"></script>
   <script src="./js/page-specific.js"></script>
   ```

---

## 🎯 Test Scenarios

### Scenario 1: New Complaint
1. Login as Raj Patel
2. Go to Complaints page
3. Fill form:
   - Category: "Plumbing"
   - Title: "Tap leaking"
   - Description: "Bathroom tap is leaking"
4. Submit
5. Verify complaint appears in My Complaints
6. Refresh page - complaint should persist

### Scenario 2: Admin Updates Complaint
1. As Admin, go to admin-complaints.html
2. View one of Raj's complaints
3. Change status from "Pending" to "In Progress"
4. Add note: "Will fix tomorrow"
5. Update Status
6. Login as Raj Patel again
7. Go to Complaints page
8. Verify status changed to "In Progress"

### Scenario 3: Profile Update
1. Login as Priya Singh
2. Go to Profile page
3. Click "Edit Profile"
4. Change name to "Priya Sharma"
5. Save
6. Verify topbar now shows "Priya Sharma"
7. Go to Dashboard
8. Verify topbar still shows "Priya Sharma"

### Scenario 4: Fee Payment
1. Login as student
2. Go to Fees page
3. Verify pending fees shown
4. (In real system, payment would update status)
5. Verify dashboard shows correct pending amount

---

## 📱 Browser Compatibility

### Desktop
- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

### Mobile
- ✅ Safari iOS 13+
- ✅ Chrome Android 90+
- ✅ Firefox Android

---

## 🔒 Security Notes

**Current Implementation** (Frontend only):
- ⚠️ Passwords stored in plain text in LocalStorage
- ⚠️ All data visible in browser developer tools
- ⚠️ No authentication on backend

**For Production**:
- 🔐 Implement backend authentication
- 🔐 Use JWT tokens
- 🔐 Hash passwords
- 🔐 Use HTTPS only
- 🔐 Validate input on backend
- 🔐 Implement CORS

---

## 🎨 Styling Customization

### Change Primary Color
Edit `css/common.css`:
```css
:root {
    --primary-green: #YOUR_COLOR;
    --accent-green: #YOUR_ACCENT;
    --light-green: #YOUR_LIGHT;
}
```

### Change Font
Edit `css/common.css`:
```css
* {
    font-family: 'Your Font Name', sans-serif;
}
```

### Adjust Spacing
Edit responsive breakpoints in `css/common.css`:
```css
@media (max-width: 900px) {
    /* Tablet styles */
}

@media (max-width: 600px) {
    /* Mobile styles */
}
```

---

## 📚 File Reference

| File | Purpose |
|------|---------|
| `js/utils.js` | Shared utilities (MUST be included in all pages) |
| `css/common.css` | Common styles (MUST be included in all pages) |
| `js/test-data.js` | Initialize sample data for testing |
| `admin-complaints.html` | Admin complaint management page |
| `profile.html` | Student profile page |
| `notices.html` | Student notices page |
| `fees.html` | Student fees page |
| `REFACTORING_SUMMARY.md` | Complete refactoring documentation |

---

## ✅ Pre-Deployment Checklist

- [ ] All pages include: `<script src="./js/utils.js"></script>`
- [ ] All pages include: `<link rel="stylesheet" href="./css/common.css">`
- [ ] No console errors when testing
- [ ] All navigation links work
- [ ] Responsive design tested on mobile
- [ ] Complaints can be created and viewed
- [ ] Admin can manage complaints
- [ ] Profile editing works
- [ ] Topbar updates correctly
- [ ] Logout clears all sessions
- [ ] LocalStorage persistence verified
- [ ] All status badges display with correct colors
- [ ] Notifications show and auto-dismiss
- [ ] No unused CSS or JS files

---

## 📞 Troubleshooting

| Issue | Solution |
|-------|----------|
| Pages won't load | Check browser console, verify file paths relative to HTML |
| Styles not applying | Clear browser cache (Ctrl+Shift+R), verify CSS link paths |
| Utils functions not available | Ensure `utils.js` is loaded before other scripts |
| Data not persisting | Check LocalStorage in DevTools, verify test-data.js ran |
| Navigation not working | Check `onclick` handlers, verify HTML file names match |
| Topbar not updating | Call `setTopbar()` after login or profile update |
| Complaints not showing | Verify `localStorage.getItem("complaints")` returns data |
| Mobile view broken | Check media queries in CSS, test in DevTools mobile view |

---

## 🎓 Learning Resources

- [MDN LocalStorage](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage)
- [CSS Grid Guide](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Grid_Layout)
- [JavaScript Async/Await](https://developer.mozilla.org/en-US/docs/Learn/JavaScript/Asynchronous)
- [Responsive Design](https://developer.mozilla.org/en-US/docs/Learn/CSS/CSS_layout/Responsive_Design)

---

**Happy Testing! 🎉**
