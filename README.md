# E-Courts India - Digital Court & Case Management System

A comprehensive, fully functional Indian E-Courts website for managing court cases, hearings, undertrial tracking, bail applications, and legal communication.

## 🎯 Project Overview

**E-Courts – Indian Digital Court & Case Management System** is a unified digital judiciary platform designed to transform the Indian judicial system through digital innovation. The platform enables efficient case management, transparent proceedings, and accessible justice for all citizens.

## ✨ Key Features

### Core Modules
- **Case Registration**: Streamlined FIR and non-FIR case registration with auto-generated case numbers
- **Hearing Management**: Schedule, reschedule, and track all court hearings with digital proceedings
- **Digital Case Timeline**: Complete timeline tracking from registration to final disposal
- **Secure Messaging**: End-to-end secure communication between judges, lawyers, clerks, and clients
- **Bail System**: Digital bail application and approval workflow with judicial oversight
- **Pro Bono Legal Aid**: Connect underprivileged citizens with pro bono legal services
- **Undertrial Tracking**: Monitor and manage undertrial cases with automated alerts
- **Notifications**: Real-time notifications for hearings, orders, and case updates
- **Document Vault**: Secure digital storage and management of all case-related documents
- **Legal Rights FAQ Chatbot**: AI-powered chatbot providing information about legal rights and procedures

## 👥 User Roles

### 1. **Judge**
- View daily cause list and assigned cases
- Add judicial remarks and pass final orders
- Approve/reject bail applications
- Close/dispose cases
- Track long-pending undertrial cases

### 2. **Lawyer**
- View assigned cases and next hearing dates
- Apply for bail on behalf of clients
- Upload petitions and documents
- Securely message clerk/judge
- Accept pro bono cases

### 3. **Court Clerk**
- Register FIR & non-FIR cases
- Auto-generate case numbers
- Assign judge & lawyer
- Add full hearing proceedings
- Update case status (Pending, Under Trial, On Bail, Disposed)
- Schedule/reschedule hearings
- Upload documents (simulate)
- Mark pro bono cases

### 4. **Client**
- View live case status
- See next hearing date
- See assigned lawyer & court
- Receive hearing notifications
- View judge orders (read-only)
- Track full case timeline

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm (Node Package Manager)

### Installation

1. **Clone or download the project**
   ```bash
   cd "e courts"
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the server**
   ```bash
   npm start
   ```

4. **Access the application**
   - Open your browser and navigate to: `http://localhost:3000`
   - The application will automatically create the database and default users

### Demo Credentials

The system comes with pre-configured demo accounts:

| Role | Username | Password |
|------|----------|----------|
| Judge | judge1 | judge123 |
| Clerk | clerk1 | clerk123 |
| Lawyer | lawyer1 | lawyer123 |
| Client | client1 | client123 |

## 📁 Project Structure

```
e-courts/
├── server.js                 # Express.js backend server
├── package.json              # Node.js dependencies
├── ecourts.db               # SQLite database (auto-created)
├── public/                  # Frontend files
│   ├── index.html          # Landing page
│   ├── login.html          # Login page
│   ├── dashboard-clerk.html # Clerk dashboard
│   ├── dashboard-judge.html # Judge dashboard
│   ├── dashboard-lawyer.html # Lawyer dashboard
│   ├── dashboard-client.html # Client dashboard
│   ├── styles.css          # Main stylesheet
│   ├── landing.js          # Landing page scripts
│   ├── login.js            # Login functionality
│   ├── dashboard-clerk.js  # Clerk dashboard logic
│   ├── dashboard-judge.js  # Judge dashboard logic
│   ├── dashboard-lawyer.js # Lawyer dashboard logic
│   ├── dashboard-client.js # Client dashboard logic
│   └── chatbot.js          # FAQ chatbot functionality
└── README.md               # This file
```

## 🎨 Design Features

- **Indian Judiciary Theme**: Deep blue, white, saffron, and green color scheme
- **Government-Style Design**: Official and professional appearance
- **Responsive Layout**: Works seamlessly on desktop, tablet, and mobile devices
- **Modern UI/UX**: Clean dashboards with card-based statistics
- **Accessibility**: User-friendly interface with clear navigation

## 🔒 Security Features

- **Role-Based Access Control**: Each role has specific permissions
- **Session Management**: Secure session-based authentication
- **Password Hashing**: Bcrypt encryption for passwords
- **Authorization Checks**: Only authorized users can perform specific actions
  - Only judges can pass orders
  - Only clerks can manage official records
  - Only lawyers can apply for bail

## 📊 Database Schema

The system uses SQLite database with the following tables:
- `users` - User accounts and roles
- `cases` - Case information and status
- `hearings` - Hearing schedules and proceedings
- `bail_applications` - Bail application records
- `messages` - Secure messaging between users
- `documents` - Document metadata
- `notifications` - User notifications
- `orders` - Judicial orders

## 🌍 SDG Goals Supported

- **SDG 10 - Reduced Inequalities**: Ensuring equal access to justice for all citizens
- **SDG 16 - Peace, Justice & Strong Institutions**: Promoting transparent and accountable judicial institutions

## 🔧 API Endpoints

### Authentication
- `POST /api/login` - User login
- `GET /api/logout` - User logout
- `GET /api/user` - Get current user info

### Cases
- `GET /api/cases` - Get cases (filtered by role)
- `POST /api/cases` - Register new case (Clerk only)
- `PUT /api/cases/:id` - Update case status

### Hearings
- `GET /api/hearings` - Get hearings
- `POST /api/hearings` - Schedule hearing (Clerk only)

### Bail Applications
- `GET /api/bail-applications` - Get bail applications
- `POST /api/bail-applications` - Apply for bail (Lawyer only)
- `PUT /api/bail-applications/:id` - Approve/reject bail (Judge only)

### Orders
- `GET /api/orders/:case_id` - Get orders for a case
- `POST /api/orders` - Pass order (Judge only)

### Messages
- `GET /api/messages` - Get messages
- `POST /api/messages` - Send message

### Statistics
- `GET /api/stats` - Get system statistics

### Chatbot
- `POST /api/chatbot` - Get chatbot response

## 🛠️ Technology Stack

- **Backend**: Node.js, Express.js
- **Database**: SQLite3
- **Authentication**: Express Session, Bcrypt
- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **Icons**: Font Awesome

## 📝 Case Status Flow

1. **Pending** - Case registered, awaiting assignment
2. **Under Trial** - Case assigned, hearings in progress
3. **On Bail** - Accused released on bail
4. **Disposed** - Case closed/finalized

## 🔄 Workflow Example

1. **Clerk** registers a new case → Auto-generates case number
2. **Clerk** assigns Judge and Lawyer
3. **Clerk** schedules hearings
4. **Judge** conducts hearings and passes orders
5. **Lawyer** applies for bail if needed
6. **Judge** approves/rejects bail
7. **Judge** disposes case with final order
8. **Client** tracks progress throughout

## 🚧 Future Enhancements

- Document upload functionality
- Email/SMS notifications
- Advanced search and filtering
- Case analytics and reporting
- Mobile app version
- Integration with government databases
- Digital signatures
- Video conferencing for hearings

## 📄 License

This project is created for educational and demonstration purposes.

## 👨‍💻 Development

To run in development mode with auto-reload:
```bash
npm run dev
```
(Requires nodemon to be installed)

## 🐛 Troubleshooting

- **Database errors**: Delete `ecourts.db` and restart the server
- **Port already in use**: Change PORT in `server.js` or set environment variable
- **Module not found**: Run `npm install` again

## 📞 Support

For issues or questions, please refer to the documentation or contact support.

---

**Built with ❤️ for Indian Judiciary Digital Transformation**

