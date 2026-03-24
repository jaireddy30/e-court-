# Demo User Accounts

## Available User Accounts for Testing

### 👨‍⚖️ Judges (5 accounts)

| Username | Password | Name | Court |
|----------|----------|------|-------|
| `judge1` | `judge123` | Hon. Justice Ramesh Kumar | Delhi High Court |
| `judge2` | `judge123` | Hon. Justice Meera Desai | Mumbai High Court |
| `judge3` | `judge123` | Hon. Justice Vikram Malhotra | Kolkata High Court |
| `judge4` | `judge123` | Hon. Justice Anjali Reddy | Chennai High Court |
| `judge5` | `judge123` | Hon. Justice Arjun Patel | Ahmedabad High Court |

### 👨‍💼 Lawyers (6 accounts)

| Username | Password | Name | Bar Number |
|----------|----------|------|------------|
| `lawyer1` | `lawyer123` | Adv. Priya Singh | BAR/2020/001 |
| `lawyer2` | `lawyer123` | Adv. Rohit Agarwal | BAR/2019/045 |
| `lawyer3` | `lawyer123` | Adv. Kavita Nair | BAR/2021/078 |
| `lawyer4` | `lawyer123` | Adv. Sameer Joshi | BAR/2018/123 |
| `lawyer5` | `lawyer123` | Adv. Deepika Menon | BAR/2022/156 |
| `lawyer6` | `lawyer123` | Adv. Vikram Rao | BAR/2020/234 |

### 👨‍💻 Clerks (1 account)

| Username | Password | Name | Court |
|----------|----------|------|-------|
| `clerk1` | `clerk123` | Rajesh Sharma | Delhi High Court |

### 👤 Clients (1 account)

| Username | Password | Name | Email |
|----------|----------|------|-------|
| `client1` | `client123` | Amit Verma | amit@email.com |

---

## How to Use

1. **Login** with any of the above credentials
2. **Test different roles** by logging out and logging in as different users
3. **Assign cases** to different judges and lawyers
4. **Test workflows** across multiple users

---

## Notes

- All passwords follow the pattern: `[role]123`
- New users are automatically created when the server starts
- Users persist in the database (`ecourts.db`)
- You can assign cases to any judge or lawyer from the dropdown menus

---

## Quick Test Scenarios

### Scenario 1: Multiple Judges
- Login as `clerk1`
- Register cases and assign them to different judges (`judge1`, `judge2`, etc.)
- Login as each judge to see their assigned cases

### Scenario 2: Multiple Lawyers
- Login as `clerk1`
- Assign different lawyers to cases
- Login as each lawyer to see their assigned cases

### Scenario 3: Cross-Court Cases
- Assign cases to judges from different courts
- Test how cases are distributed across courts

---

**All users are ready to use!** 🎉

