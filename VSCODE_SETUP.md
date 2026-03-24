# Step-by-Step Guide: Running E-Courts in VS Code

## Prerequisites Check
- ✅ Node.js installed (Download from https://nodejs.org/ if not installed)
- ✅ VS Code installed

## Step-by-Step Instructions

### Step 1: Open Project in VS Code

1. **Open VS Code**
   - Launch Visual Studio Code

2. **Open the Project Folder**
   - Click `File` → `Open Folder` (or press `Ctrl+K` then `Ctrl+O`)
   - Navigate to: `C:\Users\G S ROHAN\OneDrive\Desktop\e courts`
   - Click `Select Folder`

   **OR**

   - Right-click on the `e courts` folder
   - Select `Open with Code`

### Step 2: Open Terminal in VS Code

1. **Open Integrated Terminal**
   - Press `` Ctrl + ` `` (backtick key, usually above Tab)
   - OR go to `Terminal` → `New Terminal`
   - OR right-click in the Explorer panel → `Open in Integrated Terminal`

2. **Verify Node.js Installation**
   ```bash
   node --version
   ```
   Should show something like: `v18.x.x` or higher

3. **Verify npm Installation**
   ```bash
   npm --version
   ```
   Should show something like: `9.x.x` or higher

### Step 3: Install Dependencies

1. **Install Node.js Packages**
   ```bash
   npm install
   ```
   
   This will:
   - Download all required packages (express, sqlite3, bcryptjs, etc.)
   - Create `node_modules` folder
   - May take 1-2 minutes

2. **Wait for Installation**
   - You'll see progress in the terminal
   - Wait until you see: `added X packages` or similar message
   - No errors should appear

### Step 4: Start the Server

1. **Run the Server**
   ```bash
   npm start
   ```
   
   OR
   
   ```bash
   node server.js
   ```

2. **Check for Success Message**
   - You should see:
     ```
     Connected to SQLite database
     E-Courts server running on http://localhost:3000
     ```
   - If you see this, the server is running successfully! ✅

### Step 5: Access the Application

1. **Open Browser**
   - Open any web browser (Chrome, Firefox, Edge, etc.)

2. **Navigate to Application**
   - Type in address bar: `http://localhost:3000`
   - Press Enter

3. **You Should See**
   - The E-Courts India landing page
   - Beautiful blue-themed homepage
   - Statistics dashboard
   - Navigation menu

### Step 6: Test Login

1. **Click Login Button**
   - On the landing page, click the `Login` button (top right)
   - OR go directly to: `http://localhost:3000/login`

2. **Login with Demo Credentials**

   **Try Clerk Account:**
   - Username: `clerk1`
   - Password: `clerk123`
   - Click `Login`
   - You'll be redirected to Clerk Dashboard

   **Other Demo Accounts:**
   - Judge: `judge1` / `judge123`
   - Lawyer: `lawyer1` / `lawyer123`
   - Client: `client1` / `client123`

### Step 7: Explore the System

1. **Test Clerk Features**
   - Register a new case
   - Schedule a hearing
   - Update case status

2. **Test Other Roles**
   - Logout and login as different roles
   - Explore each dashboard

## Troubleshooting

### Problem: "npm: command not found"
**Solution:** Node.js is not installed or not in PATH
- Install Node.js from https://nodejs.org/
- Restart VS Code after installation

### Problem: "Port 3000 already in use"
**Solution:** Another application is using port 3000
- Option 1: Close the other application
- Option 2: Change port in `server.js`:
  ```javascript
  const PORT = process.env.PORT || 3001; // Change 3000 to 3001
  ```
- Then access: `http://localhost:3001`

### Problem: "Cannot find module 'express'"
**Solution:** Dependencies not installed
- Run: `npm install` again
- Make sure you're in the correct directory

### Problem: "Database error"
**Solution:** Database file issue
- Delete `ecourts.db` file (if exists)
- Restart the server
- Database will be recreated automatically

### Problem: Page shows "Cannot GET /"
**Solution:** Server not running or wrong URL
- Check terminal for server running message
- Make sure URL is exactly: `http://localhost:3000`
- Try refreshing the page

## Quick Commands Reference

```bash
# Install dependencies (first time only)
npm install

# Start server
npm start

# Stop server
Press Ctrl + C in terminal

# Restart server
Press Ctrl + C, then npm start again
```

## VS Code Tips

1. **Split Terminal**: Click the `+` icon in terminal panel to open multiple terminals
2. **Auto-save**: Enable in `File` → `Auto Save`
3. **Live Preview**: Install "Live Server" extension for HTML preview (optional)
4. **Debugging**: Set breakpoints in JavaScript files and use VS Code debugger

## Next Steps

- ✅ Server running on http://localhost:3000
- ✅ Landing page accessible
- ✅ Login working
- ✅ Dashboards functional

**Enjoy exploring the E-Courts system!** 🏛️

