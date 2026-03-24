# Quick Start Guide

## Installation & Setup

1. **Install Node.js dependencies**
   ```bash
   npm install
   ```

2. **Start the server**
   ```bash
   npm start
   ```

3. **Access the application**
   - Open browser: `http://localhost:3000`
   - The database will be created automatically
   - Default users will be created automatically

## Demo Login Credentials

| Role | Username | Password | Dashboard Features |
|------|----------|----------|-------------------|
| **Judge** | judge1 | judge123 | View cause list, pass orders, approve bail, dispose cases |
| **Clerk** | clerk1 | clerk123 | Register cases, schedule hearings, update case status |
| **Lawyer** | lawyer1 | lawyer123 | View assigned cases, apply for bail, send messages |
| **Client** | client1 | client123 | Track case status, view orders, see hearing dates |

## Testing the System

### 1. Login as Clerk
- Register a new case
- Assign a judge and lawyer
- Schedule a hearing

### 2. Login as Judge
- View today's cause list
- Pass an order on a case
- Approve/reject bail applications

### 3. Login as Lawyer
- View assigned cases
- Apply for bail
- Send messages to clerk/judge

### 4. Login as Client
- View case status
- Check upcoming hearings
- View judicial orders
- See case timeline

## Features to Test

✅ Case Registration (Clerk)
✅ Hearing Scheduling (Clerk)
✅ Case Status Updates (Clerk)
✅ Judicial Orders (Judge)
✅ Bail Applications (Lawyer → Judge)
✅ Secure Messaging (All roles)
✅ Case Timeline (Client)
✅ FAQ Chatbot (All pages)
✅ Statistics Dashboard (All roles)

## Troubleshooting

- **Port 3000 already in use**: Change PORT in server.js or use: `PORT=3001 npm start`
- **Database errors**: Delete `ecourts.db` and restart server
- **Module errors**: Run `npm install` again

## Next Steps

1. Explore all dashboards
2. Create test cases
3. Test the complete workflow
4. Try the FAQ chatbot
5. Check responsive design on mobile

Enjoy exploring the E-Courts system! 🏛️

