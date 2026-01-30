# 🚀 Quick Start Guide - Role-Based Features

## Prerequisites
- Backend running on `http://localhost:3000`
- Frontend running on `http://localhost:5173`
- MongoDB connected

## How to Test Features

### 1️⃣ **Student Role Test**

#### Step 1: Sign Up
```
1. Go to http://localhost:5173/auth/signup
2. Fill in:
   - Username: Test Student
   - Email: student@test.com
   - Password: password123
   - Confirm Password: password123
3. Click "Sign Up"
```

#### Step 2: Verify Email
```
1. Check your console/email for OTP
2. Enter OTP at /verify page
3. Click "Verify"
```

#### Step 3: Select Student Role
```
1. You'll be redirected to /role-selection
2. Click on the "Student" card (blue card)
3. Click "Continue with Selected Role"
4. You'll be redirected to /student/dashboard
```

#### Step 4: Explore Student Features
```
✅ View dashboard stats
✅ See upcoming events
✅ Register for events
✅ View joined clubs
✅ Navigate to events/clubs via sidebar
```

---

### 2️⃣ **Club Admin Role Test**

#### Step 1: Sign Up (Different Email)
```
1. Go to http://localhost:5173/auth/signup
2. Fill in:
   - Username: Club Admin
   - Email: clubadmin@test.com
   - Password: password123
3. Click "Sign Up"
```

#### Step 2: Verify Email
```
1. Enter OTP
2. Click "Verify"
```

#### Step 3: Request Club Admin Role
```
1. At /role-selection, click "Club Admin" card (purple card)
2. Click "Continue with Selected Role"
3. You'll see: "Club Admin request submitted! Awaiting approval."
4. Your role will be "pending-club-admin"
```

#### Step 4: Approve Request (As Super Admin)
```
Option A: Manual Database Update
1. Open MongoDB Compass or shell
2. Find user with email "clubadmin@test.com"
3. Update: { role: "club-admin" }

Option B: Use Admin Panel (if you have admin access)
1. Login as super admin
2. Go to /admin/dash
3. Approve pending club admin requests
```

#### Step 5: Access Club Admin Dashboard
```
1. Logout and login again as clubadmin@test.com
2. Navigate to /clubadmin
3. Explore features:
   ✅ View club statistics
   ✅ Create events at /events/add
   ✅ Manage clubs
   ✅ Scan QR codes at /qr-scan
   ✅ View analytics
```

---

### 3️⃣ **Create Event Test (Club Admin)**

```
1. Login as club admin
2. Go to /events/add
3. Fill in event details:

   **Basic Info:**
   - Event Name: "Tech Hackathon 2026"
   - Description: "24-hour coding competition"
   - Date: Select future date
   - Venue: "Main Auditorium"
   - Registration End: Select date before event

   **Schedule:** (if using new fields)
   - Add sessions with time and description

   **Venue Details:**
   - Address: "123 Campus Road"
   - Building: "Engineering Block"
   - Room: "Hall A"
   - Coordinates: "28.6139,77.2090"

   **Rules:**
   - Add eligibility criteria
   - Add team requirements
   - Add prize pool

   **Coordinators:**
   - Name: "John Doe"
   - Role: "Event Manager"
   - Email: "john@example.com"
   - Phone: "+91 1234567890"

4. Click "Create Event"
5. Event should appear in event listing
```

---

### 4️⃣ **Register for Event Test (Student)**

```
1. Login as student
2. Go to /student/dashboard
3. See event in "Upcoming Events" section
4. Click "Register" button
5. Check:
   ✅ Success toast message
   ✅ Event appears in "My Registrations"
   ✅ Can view event details at /events/:id
```

---

## 🔍 What to Check

### Frontend Checks:
```bash
✅ No console errors
✅ Role selection saves to localStorage
✅ Dashboard shows correct data
✅ Navigation works smoothly
✅ Protected routes redirect properly
✅ Unauthorized access shows error
```

### Backend Checks:
```bash
✅ /student/dashboard returns data
✅ /student/register/:eventId works
✅ Role update endpoint works
✅ Auth middleware restricts routes
✅ No server errors in terminal
```

### Database Checks:
```bash
✅ User role is saved correctly
✅ Payment records created on registration
✅ Events have new fields (schedule, venue, coordinators)
✅ Clubs show members correctly
```

---

## 🎯 Expected Behavior

### Role-Based Dashboards:
| Role | Dashboard URL | Features |
|------|--------------|----------|
| Student | `/student/dashboard` | Stats, Events, Clubs, Register |
| Club Admin | `/clubadmin` | Analytics, Create Events, Manage Clubs |
| Super Admin | `/admin/dash` | User Management, Approve Requests |

### Navigation Flow:
```
Sign Up → Verify Email → Role Selection → Dashboard
                              ↓
                    Student: /student/dashboard
                    Club Admin: /clubadmin (after approval)
                    Admin: /admin/dash
```

---

## 🐛 Common Issues & Solutions

### 1. "Cannot read property 'role' of null"
**Cause:** User not logged in or token expired  
**Fix:** Logout and login again

### 2. "You are not authorized to access this page"
**Cause:** Wrong role trying to access restricted route  
**Fix:** Check user role in localStorage, navigate to correct dashboard

### 3. Dashboard shows empty data
**Cause:** No events/clubs in database  
**Fix:** Create sample events/clubs as club admin

### 4. Registration fails
**Cause:** Backend route not working  
**Fix:** Check backend terminal for errors, ensure student routes are registered

### 5. Role selection doesn't save
**Cause:** API endpoint not found  
**Fix:** Ensure `/users/auth/update-role` route is added and backend restarted

---

## 📱 Test Scenarios

### Scenario 1: Complete Student Journey
```
1. Sign up → 2. Verify → 3. Select Student role
→ 4. View dashboard → 5. Browse events
→ 6. Register for event → 7. Check registration
✅ PASS if all steps work without errors
```

### Scenario 2: Complete Club Admin Journey
```
1. Sign up → 2. Verify → 3. Request Club Admin
→ 4. Get approved → 5. Access dashboard
→ 6. Create event → 7. View analytics
✅ PASS if event creation works
```

### Scenario 3: Role-Based Access Control
```
1. Login as student
2. Try accessing /clubadmin → Should redirect
3. Try accessing /events/add → Should redirect
4. Access /student/dashboard → Should work
✅ PASS if unauthorized routes redirect
```

---

## 🎉 Success Indicators

You've successfully implemented role-based features if:

✅ Students can register and access student dashboard  
✅ Club admins can create and manage events  
✅ Protected routes work correctly  
✅ Role selection saves and persists  
✅ Dashboards show appropriate data  
✅ Navigation adapts to user role  
✅ No console or server errors  

---

## 🔄 Next Actions

1. **Test both roles** with different accounts
2. **Create sample data** (events, clubs)
3. **Test event registration** flow
4. **Test club admin** event creation
5. **Deploy** to production when ready

---

## 📞 Need Help?

Check these files for reference:
- Frontend: `docs/ROLE_BASED_FEATURES_GUIDE.md`
- Backend: `backend/routers/student.js`
- Routes: `frontend/src/components/Router.jsx`

Happy testing! 🚀
