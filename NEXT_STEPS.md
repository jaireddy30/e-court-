# Next Steps After Installing Node.js

## ✅ Step 1: Close and Reopen VS Code (IMPORTANT!)

**Why?** VS Code needs to restart to recognize the newly installed Node.js.

1. **Close VS Code completely**
   - Close all VS Code windows
   - Make sure it's fully closed (check taskbar)

2. **Reopen VS Code**
   - Open VS Code again
   - Open your project folder: `C:\Users\G S ROHAN\OneDrive\Desktop\e courts`

## ✅ Step 2: Verify Node.js Installation

1. **Open Terminal in VS Code**
   - Press `` Ctrl + ` `` (backtick key)
   - OR go to `Terminal` → `New Terminal`

2. **Test Node.js:**
   ```bash
   node --version
   ```
   ✅ Should show: `v24.11.1` or similar (any version is fine)

3. **Test npm:**
   ```bash
   npm --version
   ```
   ✅ Should show: `10.x.x` or similar

**If you see version numbers → Great! Node.js is installed correctly!** 🎉

**If you still see "npm is not recognized":**
- Restart your computer
- Then try again

## ✅ Step 3: Install Project Dependencies

In the VS Code terminal, run:

```bash
npm install
```

**What happens:**
- Downloads all required packages (express, sqlite3, bcryptjs, etc.)
- Creates `node_modules` folder
- Takes 1-2 minutes
- You'll see progress messages

**Wait for:** `added X packages` or `up to date` message

## ✅ Step 4: Start the Server

Once `npm install` finishes, run:

```bash
npm start
```

**You should see:**
```
Connected to SQLite database
E-Courts server running on http://localhost:3000
```

✅ **Server is running!** Keep this terminal open.

## ✅ Step 5: Open the Website

1. **Open your web browser** (Chrome, Edge, Firefox, etc.)

2. **Go to:**
   ```
   http://localhost:3000
   ```

3. **You should see:**
   - Beautiful E-Courts India landing page
   - Blue-themed homepage
   - Statistics dashboard

## ✅ Step 6: Test Login

1. **Click "Login" button** (top right)

2. **Login with demo credentials:**
   - Username: `clerk1`
   - Password: `clerk123`
   - Click "Login"

3. **You'll see:** Clerk Dashboard with case management features!

## 🎉 Success Checklist

- [ ] VS Code reopened
- [ ] `node --version` works
- [ ] `npm --version` works
- [ ] `npm install` completed successfully
- [ ] `npm start` shows "server running"
- [ ] Website opens at http://localhost:3000
- [ ] Can login successfully

## 🛑 To Stop the Server

When you're done testing:
- Go back to VS Code terminal
- Press `Ctrl + C`
- Server stops

## 🔄 To Start Again Later

Just run:
```bash
npm start
```

---

**You're all set! Enjoy exploring the E-Courts system!** 🏛️

