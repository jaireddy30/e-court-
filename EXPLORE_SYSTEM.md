# Explore the E-Courts System - User Guide

## 🎉 Congratulations! Your server is running!

The E-Courts system is now live at `http://localhost:3000`

---

## 📋 What to Do Next

### 1. Explore the Landing Page

**At `http://localhost:3000`:**
- ✅ View live statistics dashboard
- ✅ Read about features
- ✅ Check out SDG Goals section
- ✅ Try the FAQ Chatbot (bottom right corner)
- ✅ Click "Login" to access dashboards

### 2. Test Each User Role

#### **A. Clerk Dashboard** (Start Here!)
**Login:** `clerk1` / `clerk123`

**What to Test:**
1. **Register a New Case**
   - Click "Register New Case" button
   - Fill in case details:
     - Case Type: Select "Criminal" or "Civil"
     - Petitioner Name: Enter a name
     - Assign Judge: Select from dropdown
     - Assign Lawyer: Select from dropdown
     - Assign Client: Select from dropdown
     - Check "Pro Bono Case" if needed
   - Click "Register Case"
   - Note the auto-generated case number!

2. **Schedule a Hearing**
   - Click "Schedule Hearing" button
   - Select the case you just created
   - Choose date and time
   - Select hearing type
   - Add proceedings (optional)
   - Click "Schedule Hearing"

3. **Update Case Status**
   - Find a case in the table
   - Click "Update" button
   - Change status to "Under Trial"
   - Assign/change judge or lawyer
   - Click "Update Case"

#### **B. Judge Dashboard**
**Login:** `judge1` / `judge123`

**What to Test:**
1. **View Today's Cause List**
   - See all hearings scheduled for today
   - View case details

2. **Pass a Judicial Order**
   - Find a case in "Assigned Cases"
   - Click "Pass Order"
   - Select order type (Interim, Final, Bail, Disposal)
   - Write the order text
   - Click "Pass Order"

3. **Approve/Reject Bail**
   - Go to "Bail Applications" section
   - Click "Decide" on a pending application
   - Select "Approve" or "Reject"
   - Add remarks
   - Submit decision

4. **Dispose a Case**
   - Find a case you want to close
   - Click "Dispose" button
   - Write final disposal order
   - Click "Dispose Case"

#### **C. Lawyer Dashboard**
**Login:** `lawyer1` / `lawyer123`

**What to Test:**
1. **View Assigned Cases**
   - See all cases assigned to you
   - Check next hearing dates

2. **Apply for Bail**
   - Click "Apply for Bail" button
   - Select a case
   - Select client (applicant)
   - Write reason for bail
   - Submit application

3. **Send Messages**
   - Go to "Messages" section
   - Click "Reply" or compose new message
   - Send to Clerk or Judge
   - Link to a case (optional)

4. **View Upcoming Hearings**
   - Check "Upcoming Hearings" section
   - See dates and times

#### **D. Client Dashboard**
**Login:** `client1` / `client123`

**What to Test:**
1. **View Case Status**
   - See all your cases
   - Check current status (Pending, Under Trial, On Bail, Disposed)
   - See assigned lawyer and court

2. **Check Hearing Dates**
   - View "Upcoming Hearings" section
   - See when your next hearing is scheduled

3. **View Judicial Orders**
   - Click "View Orders" on any case
   - Read all orders passed by the judge
   - See order dates and types

4. **Case Timeline**
   - Scroll to "Case Timeline" section
   - See complete history:
     - Case registration date
     - All hearings
     - Status changes
     - Orders passed

---

## 🔄 Complete Workflow Test

### Full Case Lifecycle:

1. **Clerk** → Register new case → Assign judge & lawyer → Schedule hearing
2. **Judge** → View cause list → Conduct hearing → Pass order
3. **Lawyer** → View case → Apply for bail → Send message to judge
4. **Judge** → Review bail application → Approve/reject → Pass order
5. **Client** → View case status → Check hearing dates → Read orders
6. **Judge** → Dispose case → Write final order
7. **Client** → View final order → See case timeline

---

## 🎯 Key Features to Explore

### 1. **FAQ Chatbot** (Available on all pages)
- Click the chat icon (bottom right)
- Ask questions like:
  - "What are my legal rights?"
  - "How do I apply for bail?"
  - "What is a hearing?"
  - "How to find a lawyer?"

### 2. **Statistics Dashboard**
- Each role sees different statistics
- Real-time case counts
- Status breakdowns

### 3. **Secure Messaging**
- Lawyers can message Clerks/Judges
- Messages linked to cases
- Secure communication channel

### 4. **Pro Bono Cases**
- Mark cases as pro bono during registration
- Track pro bono cases in statistics

### 5. **Undertrial Tracking** (Judge Dashboard)
- See long-pending cases
- Track days pending
- Take action on old cases

---

## 🛑 How to Stop the Server

When you're done testing:
1. Go back to VS Code terminal
2. Press `Ctrl + C`
3. Server stops

---

## 🔄 How to Restart Later

1. Open VS Code
2. Open terminal (`` Ctrl + ` ``)
3. Run: `npm start`
4. Open browser: `http://localhost:3000`

---

## 💡 Tips

- **Keep terminal open** while using the app
- **Database is persistent** - cases you create will remain
- **Try all roles** to see different perspectives
- **Create test cases** to explore features
- **Use the chatbot** for legal information

---

## 🎓 Learning Path

1. ✅ Start with Clerk (register cases)
2. ✅ Switch to Judge (manage cases)
3. ✅ Try Lawyer (apply for bail)
4. ✅ Check Client (view status)
5. ✅ Test complete workflow
6. ✅ Explore all features

---

**Enjoy exploring the E-Courts system!** 🏛️

If you need help with any specific feature, refer to the README.md file for detailed documentation.

