# How to Install Node.js on Windows

## The Problem
You're seeing: `npm: The term 'npm' is not recognized`

This means Node.js is not installed on your computer.

## Solution: Install Node.js

### Step 1: Download Node.js

1. **Open your web browser** (Chrome, Edge, Firefox, etc.)

2. **Go to the official Node.js website:**
   ```
   https://nodejs.org/
   ```

3. **Download the LTS Version** (Recommended)
   - You'll see two buttons: "LTS" and "Current"
   - Click the **LTS** button (Long Term Support)
   - This will download a file like: `node-v20.x.x-x64.msi`

### Step 2: Install Node.js

1. **Find the downloaded file**
   - Usually in your `Downloads` folder
   - File name: `node-v20.x.x-x64.msi`

2. **Double-click the installer**
   - Windows may ask for permission → Click "Yes"

3. **Follow the Installation Wizard:**
   - Click "Next" on the welcome screen
   - Accept the license agreement → Click "Next"
   - Choose installation location (default is fine) → Click "Next"
   - **IMPORTANT:** Make sure "Add to PATH" is checked ✅
   - Click "Next"
   - Click "Install"
   - Wait for installation (1-2 minutes)
   - Click "Finish"

### Step 3: Verify Installation

1. **Close VS Code completely** (Important!)
   - Close all VS Code windows
   - This ensures VS Code picks up the new PATH

2. **Reopen VS Code**
   - Open your project folder again

3. **Open Terminal in VS Code**
   - Press `` Ctrl + ` `` (backtick key)
   - Or Terminal → New Terminal

4. **Test Node.js:**
   ```bash
   node --version
   ```
   Should show: `v20.x.x` or similar

5. **Test npm:**
   ```bash
   npm --version
   ```
   Should show: `10.x.x` or similar

### Step 4: Now Install Project Dependencies

Once Node.js is installed, run:
```bash
npm install
```

Then start the server:
```bash
npm start
```

## Alternative: Quick Install via Command Line

If you have Chocolatey package manager:

```powershell
choco install nodejs-lts
```

## Troubleshooting

### Problem: Still shows "npm not recognized" after installation

**Solution:**
1. Close VS Code completely
2. Restart your computer (to refresh PATH)
3. Reopen VS Code
4. Try again

### Problem: Installation fails

**Solution:**
- Make sure you're downloading from https://nodejs.org/ (official site)
- Try running installer as Administrator (Right-click → Run as Administrator)
- Check if you have enough disk space

### Problem: Which version to download?

**Answer:** 
- Download **LTS** (Long Term Support) version
- It's more stable and widely supported
- Version 18.x or 20.x is perfect

## Verification Checklist

After installation, verify these work:

- [ ] `node --version` shows a version number
- [ ] `npm --version` shows a version number
- [ ] VS Code terminal recognizes both commands
- [ ] `npm install` runs without errors

## Next Steps After Installation

1. ✅ Node.js installed
2. ✅ npm working
3. Run `npm install` in your project
4. Run `npm start` to start server
5. Open `http://localhost:3000` in browser

---

**Need Help?** If you're still having issues, make sure:
- You downloaded from nodejs.org (official site)
- You restarted VS Code after installation
- You're using the VS Code integrated terminal (not external PowerShell)

