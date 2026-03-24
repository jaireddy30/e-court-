# How to Add New Users to Existing Database

## Important Note

If you've already run the server and created a database, the new users (judge2-5, lawyer2-6) won't be added automatically because the database already exists.

## Solution: Refresh the Database

### Option 1: Delete Database and Restart (Recommended for Testing)

1. **Stop the server** (Press `Ctrl + C` in terminal)

2. **Delete the database file:**
   - Find `ecourts.db` in your project folder
   - Delete it

3. **Restart the server:**
   ```bash
   npm start
   ```
   - All users (including new ones) will be created automatically

**Note:** This will delete all existing cases and data. Use only for testing!

### Option 2: Keep Existing Data (Advanced)

If you want to keep existing cases but add new users, you can manually add them through SQL or restart with a fresh database.

---

## New Users Added

### New Judges:
- `judge2` - Hon. Justice Meera Desai (Mumbai High Court)
- `judge3` - Hon. Justice Vikram Malhotra (Kolkata High Court)
- `judge4` - Hon. Justice Anjali Reddy (Chennai High Court)
- `judge5` - Hon. Justice Arjun Patel (Ahmedabad High Court)

### New Lawyers:
- `lawyer2` - Adv. Rohit Agarwal
- `lawyer3` - Adv. Kavita Nair
- `lawyer4` - Adv. Sameer Joshi
- `lawyer5` - Adv. Deepika Menon
- `lawyer6` - Adv. Vikram Rao

---

## Logout Fix

✅ **Logout now redirects to home page** (`/`)

When you click "Logout" from any dashboard, you'll be redirected to the landing page.

---

## Quick Test

1. Delete `ecourts.db` (if exists)
2. Restart server: `npm start`
3. Login as `judge2` or `lawyer2` to verify new users work
4. Test logout - should redirect to home page

