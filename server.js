const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;
const DB_FILE = path.join(__dirname, 'server_db.json');

// Middleware
app.use(cors());
app.use(express.json());

// Initialize empty database structure if not exists (no sample/seed data)
const defaultData = {
  courseInquiries: [],
  serviceBookings: [],
  generalInquiries: [],
  freeConsultations: [],
  teamConsultations: [],
  internshipInquiries: [],
  students: [],
  attendances: []
};

function readDB() {
  try {
    if (!fs.existsSync(DB_FILE)) {
      fs.writeFileSync(DB_FILE, JSON.stringify(defaultData, null, 2), 'utf-8');
      return defaultData;
    }
    const raw = fs.readFileSync(DB_FILE, 'utf-8');
    const data = JSON.parse(raw);
    // Ensure all keys exist
    for (const key of Object.keys(defaultData)) {
      if (!Array.isArray(data[key])) {
        data[key] = defaultData[key] || [];
      }
    }
    return data;
  } catch (err) {
    console.error('Error reading DB:', err);
    return defaultData;
  }
}

function writeDB(data) {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf-8');
    return true;
  } catch (err) {
    console.error('Error writing DB:', err);
    return false;
  }
}

// Ensure DB file exists on launch
readDB();

// ---------------- API ENDPOINTS ---------------- //

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', serverTime: new Date().toISOString() });
});

// Overall Stats
app.get('/api/stats', (req, res) => {
  const db = readDB();
  res.json({
    courseInquiries: db.courseInquiries.length,
    serviceBookings: db.serviceBookings.length,
    generalInquiries: db.generalInquiries.length,
    freeConsultations: db.freeConsultations.length,
    teamConsultations: db.teamConsultations.length,
    internshipInquiries: db.internshipInquiries.length,
    students: db.students.length,
    attendances: db.attendances.length
  });
});

// 1. COURSE INQUIRIES
app.get('/api/course-inquiries', (req, res) => {
  const db = readDB();
  res.json(db.courseInquiries);
});

app.post('/api/course-inquiries', (req, res) => {
  const db = readDB();
  const recordId = req.body.id || req.body._id || `inq_${Date.now()}`;
  const courseTitle = req.body.course || req.body.courseName || "General Course";
  const inquiry = {
    id: recordId,
    _id: recordId,
    name: req.body.name || "Anonymous",
    email: req.body.email || "",
    phone: req.body.phone || "",
    course: courseTitle,
    courseName: courseTitle,
    message: req.body.message || "",
    createdAt: req.body.createdAt || new Date().toISOString(),
    submittedAt: req.body.submittedAt || new Date().toISOString(),
    status: req.body.status || "New"
  };
  db.courseInquiries.unshift(inquiry);
  writeDB(db);
  console.log('New Course Inquiry saved:', inquiry.name, inquiry.course);
  res.status(201).json(inquiry);
});

app.put('/api/course-inquiries/:id', (req, res) => {
  const db = readDB();
  const idToUpdate = req.params.id;
  const index = db.courseInquiries.findIndex(item => (item.id === idToUpdate || item._id === idToUpdate));
  if (index !== -1) {
    db.courseInquiries[index] = { ...db.courseInquiries[index], ...req.body };
    writeDB(db);
    res.json(db.courseInquiries[index]);
  } else {
    res.status(404).json({ error: "Inquiry not found" });
  }
});

app.delete('/api/course-inquiries/:id', (req, res) => {
  const db = readDB();
  const idToDelete = req.params.id;
  db.courseInquiries = db.courseInquiries.filter(item => (item.id !== idToDelete && item._id !== idToDelete));
  writeDB(db);
  res.json({ success: true, message: "Deleted successfully" });
});

// 2. SERVICE BOOKINGS
app.get('/api/service-bookings', (req, res) => {
  const db = readDB();
  res.json(db.serviceBookings);
});

app.post('/api/service-bookings', (req, res) => {
  const db = readDB();
  const recordId = req.body.id || req.body._id || `inq_${Date.now()}`;
  const serviceTitle = req.body.service || req.body.serviceName || "General Service";
  const booking = {
    id: recordId,
    _id: recordId,
    name: req.body.name || "Anonymous",
    email: req.body.email || "",
    phone: req.body.phone || "",
    service: serviceTitle,
    serviceName: serviceTitle,
    message: req.body.message || "",
    createdAt: req.body.createdAt || new Date().toISOString(),
    submittedAt: req.body.submittedAt || new Date().toISOString(),
    status: req.body.status || "New"
  };
  db.serviceBookings.unshift(booking);
  writeDB(db);
  console.log('New Service Booking saved:', booking.name, booking.service);
  res.status(201).json(booking);
});

app.put('/api/service-bookings/:id', (req, res) => {
  const db = readDB();
  const idToUpdate = req.params.id;
  const index = db.serviceBookings.findIndex(item => (item.id === idToUpdate || item._id === idToUpdate));
  if (index !== -1) {
    db.serviceBookings[index] = { ...db.serviceBookings[index], ...req.body };
    writeDB(db);
    res.json(db.serviceBookings[index]);
  } else {
    res.status(404).json({ error: "Booking not found" });
  }
});

app.delete('/api/service-bookings/:id', (req, res) => {
  const db = readDB();
  const idToDelete = req.params.id;
  db.serviceBookings = db.serviceBookings.filter(item => (item.id !== idToDelete && item._id !== idToDelete));
  writeDB(db);
  res.json({ success: true, message: "Deleted successfully" });
});

// 3. GENERAL INQUIRIES (Contact Page)
app.get('/api/inquiries', (req, res) => {
  const db = readDB();
  res.json(db.generalInquiries);
});

app.post('/api/inquiries', (req, res) => {
  const db = readDB();
  const recordId = req.body.id || req.body._id || `inq_${Date.now()}`;
  const inquiry = {
    id: recordId,
    _id: recordId,
    name: req.body.name || "Anonymous",
    email: req.body.email || "",
    phone: req.body.phone || "",
    subject: req.body.subject || "Website Contact",
    message: req.body.message || "",
    createdAt: req.body.createdAt || new Date().toISOString(),
    submittedAt: req.body.submittedAt || new Date().toISOString(),
    status: req.body.status || "New"
  };
  db.generalInquiries.unshift(inquiry);
  writeDB(db);
  console.log('New General Inquiry saved:', inquiry.name);
  res.status(201).json(inquiry);
});

app.put('/api/inquiries/:id', (req, res) => {
  const db = readDB();
  const idToUpdate = req.params.id;
  const index = db.generalInquiries.findIndex(item => (item.id === idToUpdate || item._id === idToUpdate));
  if (index !== -1) {
    db.generalInquiries[index] = { ...db.generalInquiries[index], ...req.body };
    writeDB(db);
    res.json(db.generalInquiries[index]);
  } else {
    res.status(404).json({ error: "Inquiry not found" });
  }
});

app.delete('/api/inquiries/:id', (req, res) => {
  const db = readDB();
  const idToDelete = req.params.id;
  db.generalInquiries = db.generalInquiries.filter(item => (item.id !== idToDelete && item._id !== idToDelete));
  writeDB(db);
  res.json({ success: true, message: "Deleted successfully" });
});

// 4. FREE CONSULTATIONS
app.get('/api/free-consultations', (req, res) => {
  const db = readDB();
  res.json(db.freeConsultations);
});

app.post('/api/free-consultations', (req, res) => {
  const db = readDB();
  const recordId = req.body.id || req.body._id || `fc_${Date.now()}`;
  const consultation = {
    id: recordId,
    _id: recordId,
    name: req.body.name || "Anonymous",
    email: req.body.email || "",
    phone: req.body.phone || "",
    businessName: req.body.businessName || "N/A",
    service: req.body.service || "General Consultation",
    preferredDate: req.body.preferredDate || new Date().toISOString().split("T")[0],
    budget: req.body.budget || "",
    source: req.body.source || "",
    message: req.body.message || "",
    status: req.body.status || "New",
    createdAt: req.body.createdAt || new Date().toISOString(),
    submittedAt: req.body.submittedAt || new Date().toISOString()
  };
  db.freeConsultations.unshift(consultation);
  writeDB(db);
  console.log('New Free Consultation saved:', consultation.name, consultation.service);
  res.status(201).json(consultation);
});

app.put('/api/free-consultations/:id', (req, res) => {
  const db = readDB();
  const idToUpdate = req.params.id;
  const index = db.freeConsultations.findIndex(item => (item.id === idToUpdate || item._id === idToUpdate));
  if (index !== -1) {
    db.freeConsultations[index] = { ...db.freeConsultations[index], ...req.body };
    writeDB(db);
    res.json(db.freeConsultations[index]);
  } else {
    res.status(404).json({ error: "Consultation not found" });
  }
});

app.delete('/api/free-consultations/:id', (req, res) => {
  const db = readDB();
  const idToDelete = req.params.id;
  db.freeConsultations = db.freeConsultations.filter(item => (item.id !== idToDelete && item._id !== idToDelete));
  writeDB(db);
  res.json({ success: true, message: "Deleted successfully" });
});

// 5. TEAM CONSULTATIONS
app.get('/api/team-consultations', (req, res) => {
  const db = readDB();
  res.json(db.teamConsultations);
});

app.post('/api/team-consultations', (req, res) => {
  const db = readDB();
  const recordId = req.body.id || req.body._id || `tc_${Date.now()}`;
  const topicTitle = req.body.inquiryType || req.body.topic || "General Consultation";
  const consultation = {
    id: recordId,
    _id: recordId,
    name: req.body.name || "Anonymous",
    email: req.body.email || "",
    phone: req.body.phone || "",
    inquiryType: topicTitle,
    topic: topicTitle,
    message: req.body.message || "",
    createdAt: req.body.createdAt || new Date().toISOString(),
    submittedAt: req.body.submittedAt || new Date().toISOString(),
    status: req.body.status || "New"
  };
  db.teamConsultations.unshift(consultation);
  writeDB(db);
  console.log('New Team Consultation saved:', consultation.name, consultation.inquiryType);
  res.status(201).json(consultation);
});

app.put('/api/team-consultations/:id', (req, res) => {
  const db = readDB();
  const idToUpdate = req.params.id;
  const index = db.teamConsultations.findIndex(item => (item.id === idToUpdate || item._id === idToUpdate));
  if (index !== -1) {
    db.teamConsultations[index] = { ...db.teamConsultations[index], ...req.body };
    writeDB(db);
    res.json(db.teamConsultations[index]);
  } else {
    res.status(404).json({ error: "Consultation not found" });
  }
});

app.delete('/api/team-consultations/:id', (req, res) => {
  const db = readDB();
  const idToDelete = req.params.id;
  db.teamConsultations = db.teamConsultations.filter(item => (item.id !== idToDelete && item._id !== idToDelete));
  writeDB(db);
  res.json({ success: true, message: "Deleted successfully" });
});

// 6. INTERNSHIP INQUIRIES
app.get('/api/internship-inquiries', (req, res) => {
  const db = readDB();
  res.json(db.internshipInquiries);
});

app.post('/api/internship-inquiries', (req, res) => {
  const db = readDB();
  const recordId = req.body.id || req.body._id || `int_${Date.now()}`;
  const application = {
    id: recordId,
    _id: recordId,
    name: req.body.name || "Anonymous",
    email: req.body.email || "",
    phone: req.body.phone || "",
    internship: req.body.internship || "IT Internship",
    experience: req.body.experience || "",
    message: req.body.message || "",
    createdAt: req.body.createdAt || new Date().toISOString(),
    submittedAt: req.body.submittedAt || new Date().toISOString(),
    status: req.body.status || "New"
  };
  db.internshipInquiries.unshift(application);
  writeDB(db);
  console.log('New Internship Application saved:', application.name, application.internship);
  res.status(201).json(application);
});

app.put('/api/internship-inquiries/:id', (req, res) => {
  const db = readDB();
  const idToUpdate = req.params.id;
  const index = db.internshipInquiries.findIndex(item => (item.id === idToUpdate || item._id === idToUpdate));
  if (index !== -1) {
    db.internshipInquiries[index] = { ...db.internshipInquiries[index], ...req.body };
    writeDB(db);
    res.json(db.internshipInquiries[index]);
  } else {
    res.status(404).json({ error: "Application not found" });
  }
});

app.delete('/api/internship-inquiries/:id', (req, res) => {
  const db = readDB();
  const idToDelete = req.params.id;
  db.internshipInquiries = db.internshipInquiries.filter(item => (item.id !== idToDelete && item._id !== idToDelete));
  writeDB(db);
  res.json({ success: true, message: "Deleted successfully" });
});

// 7. STUDENTS
app.get('/api/students', (req, res) => {
  const db = readDB();
  res.json(db.students);
});

app.post('/api/students', (req, res) => {
  const db = readDB();
  const student = {
    _id: Date.now().toString(),
    ...req.body,
    createdAt: new Date().toISOString()
  };
  db.students.unshift(student);
  writeDB(db);
  res.status(201).json(student);
});

app.put('/api/students/:id', (req, res) => {
  const db = readDB();
  const id = req.params.id;
  const index = db.students.findIndex(s => s._id === id || s.id === id);
  if (index !== -1) {
    db.students[index] = { ...db.students[index], ...req.body };
    writeDB(db);
    res.json(db.students[index]);
  } else {
    res.status(404).json({ error: "Student not found" });
  }
});

app.delete('/api/students/:id', (req, res) => {
  const db = readDB();
  const id = req.params.id;
  db.students = db.students.filter(s => s._id !== id && s.id !== id);
  writeDB(db);
  res.json({ success: true });
});

// 8. ATTENDANCES
app.get('/api/attendances', (req, res) => {
  const db = readDB();
  res.json(db.attendances);
});

app.post('/api/attendances', (req, res) => {
  const db = readDB();
  const attendance = {
    _id: Date.now().toString(),
    ...req.body,
    createdAt: new Date().toISOString()
  };
  db.attendances.unshift(attendance);
  writeDB(db);
  res.status(201).json(attendance);
});

// SEO Manifest for canonical redirects, private routes, and true 404 status handling
const seoManifestPath = path.join(__dirname, 'src', 'seo', 'seoManifest.json');
let seoManifest = { redirects: {}, routes: [] };
try {
  if (fs.existsSync(seoManifestPath)) {
    seoManifest = JSON.parse(fs.readFileSync(seoManifestPath, 'utf8'));
  }
} catch (err) {
  console.warn('Could not load seoManifest.json:', err.message);
}

const KNOWN_ROUTE_SET = new Set((seoManifest.routes || []).map((r) => r.path));

// Trailing slash consistency & canonical service sub-path 301 redirects
app.use((req, res, next) => {
  if (req.method !== 'GET' || req.path.startsWith('/api/')) return next();

  if (req.path.length > 1 && req.path.endsWith('/')) {
    const cleanPath = req.path.replace(/\/+$/, '');
    const query = req.url.slice(req.path.length);
    return res.redirect(301, cleanPath + query);
  }

  const redirectTarget = seoManifest.redirects?.[req.path];
  if (redirectTarget) {
    return res.redirect(301, redirectTarget);
  }

  return next();
});

// Serve static assets (JS, CSS, images, sitemap.xml, robots.txt) WITHOUT directory trailing-slash redirects
const buildPath = path.join(__dirname, 'build');
if (fs.existsSync(buildPath)) {
  app.use(
    express.static(buildPath, {
      redirect: false,
      index: false,
      setHeaders: (res, filePath) => {
        if (filePath.includes(`${path.sep}static${path.sep}`)) {
          res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
        } else if (/\.(webp|png|jpe?g|svg|ico|woff2?)$/i.test(filePath)) {
          res.setHeader('Cache-Control', 'public, max-age=604800');
        } else if (/\.html$/i.test(filePath)) {
          res.setHeader('Cache-Control', 'public, max-age=0, must-revalidate');
        }
      },
    })
  );

  app.get('*', (req, res) => {
    const cleanPath = req.path === '/' ? '/' : req.path.replace(/\/+$/, '');
    const isPrivateAppPath =
      cleanPath.startsWith('/admin') ||
      cleanPath === '/login' ||
      cleanPath === '/attendance' ||
      cleanPath === '/registration';

    if (!isPrivateAppPath && !KNOWN_ROUTE_SET.has(cleanPath)) {
      res.setHeader('X-Robots-Tag', 'noindex, nofollow');
      const notFoundPage = path.join(buildPath, '404.html');
      if (fs.existsSync(notFoundPage)) {
        return res.status(404).sendFile(notFoundPage);
      }
      return res.status(404).sendFile(path.join(buildPath, 'index.html'));
    }

    if (isPrivateAppPath) {
      res.setHeader('X-Robots-Tag', 'noindex, nofollow');
    }

    const prerenderedPath =
      cleanPath === '/'
        ? path.join(buildPath, 'index.html')
        : path.join(buildPath, cleanPath.replace(/^\/+/, ''), 'index.html');

    if (fs.existsSync(prerenderedPath)) {
      return res.sendFile(prerenderedPath);
    }
    return res.sendFile(path.join(buildPath, 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`=========================================`);
  console.log(`Yugantar Technologies Backend Server Running`);
  console.log(`Port: ${PORT}`);
  console.log(`Database File: ${DB_FILE}`);
  console.log(`Ready to receive inquiries & admin requests`);
  console.log(`=========================================`);
});

