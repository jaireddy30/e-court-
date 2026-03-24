const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const bcrypt = require('bcryptjs');
const session = require('express-session');
const path = require('path');
const bodyParser = require('body-parser');
const multer = require('multer');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(express.static('public'));
app.use(session({
  secret: 'e-courts-india-secret-key-2024',
  resave: false,
  saveUninitialized: false,
  cookie: { secure: false, maxAge: 24 * 60 * 60 * 1000 }
}));

// Database initialization
const db = new sqlite3.Database('./ecourts.db', (err) => {
  if (err) {
    console.error('Error opening database:', err);
  } else {
    console.log('Connected to SQLite database');
    initializeDatabase();
  }
});

// Initialize database tables
function initializeDatabase() {
  // Users table
  db.run(`CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    role TEXT NOT NULL,
    name TEXT NOT NULL,
    email TEXT,
    phone TEXT,
    bar_number TEXT,
    court_name TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  // Cases table
  db.run(`CREATE TABLE IF NOT EXISTS cases (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    case_number TEXT UNIQUE NOT NULL,
    case_type TEXT NOT NULL,
    fir_number TEXT,
    petitioner_name TEXT NOT NULL,
    respondent_name TEXT,
    case_description TEXT,
    status TEXT DEFAULT 'Pending',
    judge_id INTEGER,
    clerk_id INTEGER,
    lawyer_id INTEGER,
    client_id INTEGER,
    is_pro_bono INTEGER DEFAULT 0,
    registration_date DATETIME DEFAULT CURRENT_TIMESTAMP,
    disposal_date DATETIME,
    FOREIGN KEY (judge_id) REFERENCES users(id),
    FOREIGN KEY (clerk_id) REFERENCES users(id),
    FOREIGN KEY (lawyer_id) REFERENCES users(id),
    FOREIGN KEY (client_id) REFERENCES users(id)
  )`);

  // Hearings table
  db.run(`CREATE TABLE IF NOT EXISTS hearings (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    case_id INTEGER NOT NULL,
    hearing_date DATETIME NOT NULL,
    hearing_type TEXT,
    proceedings TEXT,
    status TEXT DEFAULT 'Scheduled',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (case_id) REFERENCES cases(id)
  )`);

  // Bail applications table
  db.run(`CREATE TABLE IF NOT EXISTS bail_applications (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    case_id INTEGER NOT NULL,
    applicant_id INTEGER NOT NULL,
    lawyer_id INTEGER NOT NULL,
    application_date DATETIME DEFAULT CURRENT_TIMESTAMP,
    reason TEXT,
    status TEXT DEFAULT 'Pending',
    judge_remarks TEXT,
    approved_date DATETIME,
    FOREIGN KEY (case_id) REFERENCES cases(id),
    FOREIGN KEY (applicant_id) REFERENCES users(id),
    FOREIGN KEY (lawyer_id) REFERENCES users(id)
  )`);

  // Messages table
  db.run(`CREATE TABLE IF NOT EXISTS messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    sender_id INTEGER NOT NULL,
    receiver_id INTEGER NOT NULL,
    case_id INTEGER,
    subject TEXT,
    message TEXT NOT NULL,
    is_read INTEGER DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (sender_id) REFERENCES users(id),
    FOREIGN KEY (receiver_id) REFERENCES users(id),
    FOREIGN KEY (case_id) REFERENCES cases(id)
  )`);

  // Documents table
  db.run(`CREATE TABLE IF NOT EXISTS documents (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    case_id INTEGER NOT NULL,
    uploaded_by INTEGER NOT NULL,
    document_name TEXT NOT NULL,
    document_type TEXT,
    file_path TEXT,
    uploaded_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (case_id) REFERENCES cases(id),
    FOREIGN KEY (uploaded_by) REFERENCES users(id)
  )`);

  // Notifications table
  db.run(`CREATE TABLE IF NOT EXISTS notifications (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    title TEXT NOT NULL,
    message TEXT NOT NULL,
    type TEXT,
    is_read INTEGER DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id)
  )`);

  // Orders table
  db.run(`CREATE TABLE IF NOT EXISTS orders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    case_id INTEGER NOT NULL,
    judge_id INTEGER NOT NULL,
    order_type TEXT NOT NULL,
    order_text TEXT NOT NULL,
    order_date DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (case_id) REFERENCES cases(id),
    FOREIGN KEY (judge_id) REFERENCES users(id)
  )`);

  // Create default users for testing
  createDefaultUsers();
}

// Create default users
function createDefaultUsers() {
  const defaultUsers = [
    // Judges
    { username: 'judge1', password: 'judge123', role: 'Judge', name: 'Hon. Justice Ramesh Kumar', email: 'judge1@ecourts.gov.in', court_name: 'Delhi High Court' },
    { username: 'judge2', password: 'judge123', role: 'Judge', name: 'Hon. Justice Meera Desai', email: 'judge2@ecourts.gov.in', court_name: 'Mumbai High Court' },
    { username: 'judge3', password: 'judge123', role: 'Judge', name: 'Hon. Justice Vikram Malhotra', email: 'judge3@ecourts.gov.in', court_name: 'Kolkata High Court' },
    { username: 'judge4', password: 'judge123', role: 'Judge', name: 'Hon. Justice Anjali Reddy', email: 'judge4@ecourts.gov.in', court_name: 'Chennai High Court' },
    { username: 'judge5', password: 'judge123', role: 'Judge', name: 'Hon. Justice Arjun Patel', email: 'judge5@ecourts.gov.in', court_name: 'Ahmedabad High Court' },
    
    // Clerks
    { username: 'clerk1', password: 'clerk123', role: 'Clerk', name: 'Rajesh Sharma', email: 'clerk1@ecourts.gov.in', court_name: 'Delhi High Court' },
    
    // Lawyers
    { username: 'lawyer1', password: 'lawyer123', role: 'Lawyer', name: 'Adv. Priya Singh', email: 'lawyer1@law.com', bar_number: 'BAR/2020/001' },
    { username: 'lawyer2', password: 'lawyer123', role: 'Lawyer', name: 'Adv. Rohit Agarwal', email: 'lawyer2@law.com', bar_number: 'BAR/2019/045' },
    { username: 'lawyer3', password: 'lawyer123', role: 'Lawyer', name: 'Adv. Kavita Nair', email: 'lawyer3@law.com', bar_number: 'BAR/2021/078' },
    { username: 'lawyer4', password: 'lawyer123', role: 'Lawyer', name: 'Adv. Sameer Joshi', email: 'lawyer4@law.com', bar_number: 'BAR/2018/123' },
    { username: 'lawyer5', password: 'lawyer123', role: 'Lawyer', name: 'Adv. Deepika Menon', email: 'lawyer5@law.com', bar_number: 'BAR/2022/156' },
    { username: 'lawyer6', password: 'lawyer123', role: 'Lawyer', name: 'Adv. Vikram Rao', email: 'lawyer6@law.com', bar_number: 'BAR/2020/234' },
    
    // Clients
    { username: 'client1', password: 'client123', role: 'Client', name: 'Amit Verma', email: 'amit@email.com', phone: '9876543210' }
  ];

  defaultUsers.forEach(user => {
    bcrypt.hash(user.password, 10, (err, hash) => {
      if (err) return;
      db.run(`INSERT OR IGNORE INTO users (username, password, role, name, email, phone, bar_number, court_name) 
              VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [user.username, hash, user.role, user.name, user.email, user.phone || null, user.bar_number || null, user.court_name || null]);
    });
  });
}

// Routes
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/login', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'login.html'));
});

app.post('/api/login', (req, res) => {
  const { username, password } = req.body;
  
  db.get('SELECT * FROM users WHERE username = ?', [username], (err, user) => {
    if (err) {
      return res.status(500).json({ success: false, message: 'Database error' });
    }
    
    if (!user) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }
    
    bcrypt.compare(password, user.password, (err, match) => {
      if (err || !match) {
        return res.status(401).json({ success: false, message: 'Invalid credentials' });
      }
      
      req.session.user = {
        id: user.id,
        username: user.username,
        role: user.role,
        name: user.name
      };
      
      res.json({ success: true, user: req.session.user });
    });
  });
});

app.get('/api/logout', (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).json({ success: false, message: 'Error logging out' });
    }
    res.redirect('/');
  });
});

app.get('/api/user', (req, res) => {
  if (!req.session.user) {
    return res.status(401).json({ success: false });
  }
  res.json({ success: true, user: req.session.user });
});

// Middleware to check authentication
function requireAuth(req, res, next) {
  if (!req.session.user) {
    return res.status(401).json({ success: false, message: 'Unauthorized' });
  }
  next();
}

// Dashboard routes
app.get('/dashboard', requireAuth, (req, res) => {
  const role = req.session.user.role;
  const dashboardFile = `dashboard-${role.toLowerCase()}.html`;
  res.sendFile(path.join(__dirname, 'public', dashboardFile));
});

// API Routes for cases
app.get('/api/cases', requireAuth, (req, res) => {
  const user = req.session.user;
  let query = 'SELECT c.*, u1.name as judge_name, u2.name as clerk_name, u3.name as lawyer_name, u4.name as client_name FROM cases c LEFT JOIN users u1 ON c.judge_id = u1.id LEFT JOIN users u2 ON c.clerk_id = u2.id LEFT JOIN users u3 ON c.lawyer_id = u3.id LEFT JOIN users u4 ON c.client_id = u4.id';
  let params = [];

  if (user.role === 'Judge') {
    query += ' WHERE c.judge_id = ?';
    params.push(user.id);
  } else if (user.role === 'Lawyer') {
    query += ' WHERE c.lawyer_id = ?';
    params.push(user.id);
  } else if (user.role === 'Client') {
    query += ' WHERE c.client_id = ?';
    params.push(user.id);
  } else if (user.role === 'Clerk') {
    query += ' WHERE c.clerk_id = ? OR c.clerk_id IS NULL';
    params.push(user.id);
  }

  query += ' ORDER BY c.registration_date DESC';

  db.all(query, params, (err, cases) => {
    if (err) {
      return res.status(500).json({ success: false, message: err.message });
    }
    res.json({ success: true, cases });
  });
});

app.post('/api/cases', requireAuth, (req, res) => {
  if (req.session.user.role !== 'Clerk') {
    return res.status(403).json({ success: false, message: 'Only clerks can register cases' });
  }

  const { case_type, fir_number, petitioner_name, respondent_name, case_description, judge_id, lawyer_id, client_id, is_pro_bono } = req.body;
  
  // Generate case number
  const year = new Date().getFullYear();
  const randomNum = Math.floor(1000 + Math.random() * 9000);
  const case_number = `CASE/${year}/${randomNum}`;

  db.run(`INSERT INTO cases (case_number, case_type, fir_number, petitioner_name, respondent_name, case_description, judge_id, clerk_id, lawyer_id, client_id, is_pro_bono) 
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [case_number, case_type, fir_number || null, petitioner_name, respondent_name || null, case_description || null, judge_id || null, req.session.user.id, lawyer_id || null, client_id || null, is_pro_bono ? 1 : 0],
    function(err) {
      if (err) {
        return res.status(500).json({ success: false, message: err.message });
      }
      res.json({ success: true, case_id: this.lastID, case_number });
    });
});

app.put('/api/cases/:id', requireAuth, (req, res) => {
  const { status, judge_id, lawyer_id } = req.body;
  const caseId = req.params.id;
  const user = req.session.user;

  let updateFields = [];
  let params = [];

  if (user.role === 'Clerk') {
    if (status) {
      updateFields.push('status = ?');
      params.push(status);
    }
    if (judge_id) {
      updateFields.push('judge_id = ?');
      params.push(judge_id);
    }
    if (lawyer_id) {
      updateFields.push('lawyer_id = ?');
      params.push(lawyer_id);
    }
  } else if (user.role === 'Judge' && status) {
    updateFields.push('status = ?');
    params.push(status);
    if (status === 'Disposed') {
      updateFields.push('disposal_date = ?');
      params.push(new Date().toISOString());
    }
  }

  if (updateFields.length === 0) {
    return res.status(400).json({ success: false, message: 'No valid updates' });
  }

  params.push(caseId);
  db.run(`UPDATE cases SET ${updateFields.join(', ')} WHERE id = ?`, params, function(err) {
    if (err) {
      return res.status(500).json({ success: false, message: err.message });
    }
    res.json({ success: true });
  });
});

// API Routes for hearings
app.get('/api/hearings', requireAuth, (req, res) => {
  const user = req.session.user;
  let query = `SELECT h.*, c.case_number, c.petitioner_name, c.id as case_id FROM hearings h 
                JOIN cases c ON h.case_id = c.id`;
  let params = [];

  if (user.role === 'Judge') {
    query += ' WHERE c.judge_id = ?';
    params.push(user.id);
  } else if (user.role === 'Lawyer') {
    query += ' WHERE c.lawyer_id = ?';
    params.push(user.id);
  } else if (user.role === 'Client') {
    query += ' WHERE c.client_id = ?';
    params.push(user.id);
  } else if (user.role === 'Clerk') {
    // Clerks can see all hearings
  }

  query += ' ORDER BY h.hearing_date ASC';

  db.all(query, params, (err, hearings) => {
    if (err) {
      return res.status(500).json({ success: false, message: err.message });
    }
    res.json({ success: true, hearings });
  });
});

app.post('/api/hearings', requireAuth, (req, res) => {
  if (req.session.user.role !== 'Clerk') {
    return res.status(403).json({ success: false, message: 'Only clerks can schedule hearings' });
  }

  const { case_id, hearing_date, hearing_type, proceedings } = req.body;

  db.run(`INSERT INTO hearings (case_id, hearing_date, hearing_type, proceedings) VALUES (?, ?, ?, ?)`,
    [case_id, hearing_date, hearing_type || null, proceedings || null],
    function(err) {
      if (err) {
        return res.status(500).json({ success: false, message: err.message });
      }
      res.json({ success: true, hearing_id: this.lastID });
    });
});

// API Routes for bail applications
app.get('/api/bail-applications', requireAuth, (req, res) => {
  const user = req.session.user;
  let query = `SELECT b.*, c.case_number, u1.name as applicant_name, u2.name as lawyer_name 
               FROM bail_applications b 
               JOIN cases c ON b.case_id = c.id 
               JOIN users u1 ON b.applicant_id = u1.id 
               JOIN users u2 ON b.lawyer_id = u2.id`;
  let params = [];

  if (user.role === 'Judge') {
    query += ' WHERE c.judge_id = ?';
    params.push(user.id);
  } else if (user.role === 'Lawyer') {
    query += ' WHERE b.lawyer_id = ?';
    params.push(user.id);
  } else if (user.role === 'Client') {
    query += ' WHERE b.applicant_id = ?';
    params.push(user.id);
  }

  query += ' ORDER BY b.application_date DESC';

  db.all(query, params, (err, applications) => {
    if (err) {
      return res.status(500).json({ success: false, message: err.message });
    }
    res.json({ success: true, applications });
  });
});

app.post('/api/bail-applications', requireAuth, (req, res) => {
  if (req.session.user.role !== 'Lawyer') {
    return res.status(403).json({ success: false, message: 'Only lawyers can apply for bail' });
  }

  const { case_id, applicant_id, reason } = req.body;

  db.run(`INSERT INTO bail_applications (case_id, applicant_id, lawyer_id, reason) VALUES (?, ?, ?, ?)`,
    [case_id, applicant_id, req.session.user.id, reason],
    function(err) {
      if (err) {
        return res.status(500).json({ success: false, message: err.message });
      }
      res.json({ success: true, application_id: this.lastID });
    });
});

app.put('/api/bail-applications/:id', requireAuth, (req, res) => {
  if (req.session.user.role !== 'Judge') {
    return res.status(403).json({ success: false, message: 'Only judges can approve/reject bail' });
  }

  const { status, judge_remarks } = req.body;
  const applicationId = req.params.id;

  db.run(`UPDATE bail_applications SET status = ?, judge_remarks = ?, approved_date = ? WHERE id = ?`,
    [status, judge_remarks || null, status === 'Approved' ? new Date().toISOString() : null, applicationId],
    function(err) {
      if (err) {
        return res.status(500).json({ success: false, message: err.message });
      }
      res.json({ success: true });
    });
});

// API Routes for messages
app.get('/api/messages', requireAuth, (req, res) => {
  const userId = req.session.user.id;
  
  db.all(`SELECT m.*, u1.name as sender_name, u2.name as receiver_name, c.case_number 
          FROM messages m 
          LEFT JOIN users u1 ON m.sender_id = u1.id 
          LEFT JOIN users u2 ON m.receiver_id = u2.id 
          LEFT JOIN cases c ON m.case_id = c.id 
          WHERE m.receiver_id = ? OR m.sender_id = ? 
          ORDER BY m.created_at DESC`,
    [userId, userId], (err, messages) => {
      if (err) {
        return res.status(500).json({ success: false, message: err.message });
      }
      res.json({ success: true, messages });
    });
});

app.post('/api/messages', requireAuth, (req, res) => {
  const { receiver_id, case_id, subject, message } = req.body;

  db.run(`INSERT INTO messages (sender_id, receiver_id, case_id, subject, message) VALUES (?, ?, ?, ?, ?)`,
    [req.session.user.id, receiver_id, case_id || null, subject || null, message],
    function(err) {
      if (err) {
        return res.status(500).json({ success: false, message: err.message });
      }
      res.json({ success: true, message_id: this.lastID });
    });
});

// API Routes for orders
app.get('/api/orders/:case_id', requireAuth, (req, res) => {
  const caseId = req.params.case_id;

  db.all(`SELECT o.*, u.name as judge_name FROM orders o 
          JOIN users u ON o.judge_id = u.id 
          WHERE o.case_id = ? 
          ORDER BY o.order_date DESC`,
    [caseId], (err, orders) => {
      if (err) {
        return res.status(500).json({ success: false, message: err.message });
      }
      res.json({ success: true, orders });
    });
});

app.post('/api/orders', requireAuth, (req, res) => {
  if (req.session.user.role !== 'Judge') {
    return res.status(403).json({ success: false, message: 'Only judges can pass orders' });
  }

  const { case_id, order_type, order_text } = req.body;

  db.run(`INSERT INTO orders (case_id, judge_id, order_type, order_text) VALUES (?, ?, ?, ?)`,
    [case_id, req.session.user.id, order_type, order_text],
    function(err) {
      if (err) {
        return res.status(500).json({ success: false, message: err.message });
      }
      res.json({ success: true, order_id: this.lastID });
    });
});

// API Routes for users (to get lists for dropdowns)
app.get('/api/users', requireAuth, (req, res) => {
  const { role } = req.query;
  let query = 'SELECT id, name, username, role FROM users';
  let params = [];

  if (role) {
    query += ' WHERE role = ?';
    params.push(role);
  }

  db.all(query, params, (err, users) => {
    if (err) {
      return res.status(500).json({ success: false, message: err.message });
    }
    res.json({ success: true, users });
  });
});

// API Routes for statistics
app.get('/api/stats', (req, res) => {
  const stats = {};
  
  db.get('SELECT COUNT(*) as total FROM cases', [], (err, row) => {
    if (err) return res.status(500).json({ success: false });
    stats.totalCases = row.total;
    
    db.get('SELECT COUNT(*) as total FROM cases WHERE status = "Pending"', [], (err, row) => {
      if (err) return res.status(500).json({ success: false });
      stats.pendingCases = row.total;
      
      db.get('SELECT COUNT(*) as total FROM cases WHERE status = "Under Trial"', [], (err, row) => {
        if (err) return res.status(500).json({ success: false });
        stats.underTrialCases = row.total;
        
        db.get('SELECT COUNT(*) as total FROM cases WHERE status = "On Bail"', [], (err, row) => {
          if (err) return res.status(500).json({ success: false });
          stats.onBailCases = row.total;
          
          db.get('SELECT COUNT(*) as total FROM cases WHERE status = "Disposed"', [], (err, row) => {
            if (err) return res.status(500).json({ success: false });
            stats.disposedCases = row.total;
            
            db.get('SELECT COUNT(*) as total FROM cases WHERE is_pro_bono = 1', [], (err, row) => {
              if (err) return res.status(500).json({ success: false });
              stats.proBonoCases = row.total;
              
              res.json({ success: true, stats });
            });
          });
        });
      });
    });
  });
});

// API Route for FAQ Chatbot
app.post('/api/chatbot', (req, res) => {
  const { message } = req.body;
  const lowerMessage = message.toLowerCase();
  
  const responses = {
    'rights': 'As a citizen of India, you have fundamental rights including Right to Equality, Right to Freedom, Right against Exploitation, Right to Freedom of Religion, Cultural and Educational Rights, and Right to Constitutional Remedies.',
    'bail': 'Bail is a legal process where an accused person can be released from custody pending trial. You can apply for bail through your lawyer. The judge will consider factors like the nature of the offense, evidence, and flight risk.',
    'lawyer': 'To find a lawyer, you can contact the Bar Council of India or your local bar association. For pro bono (free) legal aid, you can contact Legal Services Authorities or NGOs providing legal assistance.',
    'case': 'To file a case, you need to approach the appropriate court with necessary documents. For criminal cases, an FIR must be filed at a police station first. For civil cases, you can directly approach the court.',
    'hearing': 'A hearing is a scheduled court proceeding where parties present their arguments. You will receive a notice with the date and time. It is mandatory to attend hearings unless excused by the court.',
    'order': 'A judicial order is a formal decision or directive issued by a judge. Orders can be interim (temporary) or final. You can view orders related to your case in your dashboard.',
    'appeal': 'An appeal is a request to a higher court to review a lower court\'s decision. Appeals must be filed within a specified time limit (usually 30-90 days) from the date of the order.',
    'witness': 'A witness is someone who provides testimony in court. Witnesses are required to tell the truth and can be cross-examined by both parties.',
    'evidence': 'Evidence includes documents, objects, or testimony presented in court to prove or disprove facts. All evidence must be relevant and admissible under the Indian Evidence Act.',
    'constitution': 'The Constitution of India is the supreme law of the land. It guarantees fundamental rights and establishes the structure of government, including the judiciary system.',
    'help': 'I can help you with information about legal rights, bail procedures, finding lawyers, filing cases, hearings, orders, appeals, and general legal information. What would you like to know?'
  };
  
  let response = 'I can help you with legal information. You can ask me about:\n- Your legal rights\n- Bail procedures\n- Finding a lawyer\n- Filing a case\n- Court hearings\n- Judicial orders\n- Appeals\n- Legal procedures\n\nWhat would you like to know?';
  
  for (const [key, value] of Object.entries(responses)) {
    if (lowerMessage.includes(key)) {
      response = value;
      break;
    }
  }
  
  res.json({ success: true, response });
});

// Start server
app.listen(PORT, () => {
  console.log(`E-Courts server running on http://localhost:${PORT}`);
});

