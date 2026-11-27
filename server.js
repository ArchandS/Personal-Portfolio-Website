const express = require('express');
const cors = require('cors');
const path = require('path');
const db = require('./database/db');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static frontend assets
app.use(express.static(path.join(__dirname, 'public')));

// Resume Profile Data
const resumeProfile = {
  name: 'Archand S',
  tagline: 'AI & Machine Learning Engineer | Quantum Tech Undergraduate',
  contact: {
    phone: '+91 9443255478',
    email: 'archands3366@gmail.com',
    linkedin: 'https://linkedin.com/in/archand-s-b3092a3b6',
    github: 'https://github.com/ArchandS',
    location: 'Tirupur / Coimbatore, Tamil Nadu, India'
  },
  objective: 'Motivated B.Tech AI (Quantum Technologies) undergraduate with a strong foundation in programming and machine learning, seeking opportunities to contribute to innovative projects and gain practical experience in real-world AI applications.',
  education: [
    {
      institution: 'Amrita Vishwa Vidyapeetham',
      location: 'Coimbatore, Tamil Nadu',
      degree: 'B.Tech in Artificial Intelligence (Quantum Technologies)',
      status: 'Currently in 2nd Year',
      period: '2025 - 2029',
      highlights: 'Focus on Quantum Computing Foundations, Deep Learning Architectures, Neural ODEs, and Edge AI.'
    },
    {
      institution: 'Vikas Vidyalaya Matric Higher Secondary School',
      location: 'Tirupur, Tamil Nadu',
      degree: 'Higher Secondary (12th) – Computer Science Group',
      status: 'Score: 85%',
      period: '2024 - 2025',
      highlights: 'Computer Science, Mathematics, Physics, Chemistry.'
    },
    {
      institution: 'Little Flower Convent Matriculation Higher Secondary School',
      location: 'Tirupur, Tamil Nadu',
      degree: 'Secondary School (10th)',
      status: 'Score: 72%',
      period: '2022 - 2023',
      
    }
  ],
  skills: {
    languages: [
      { name: 'Python', level: 'Expert', icon: 'python' },
      { name: 'Java', level: 'Proficient', icon: 'java' },
      { name: 'JavaScript', level: 'Proficient', icon: 'javascript' },
      { name: 'HTML5', level: 'Advanced', icon: 'html5' },
      { name: 'CSS3', level: 'Advanced', icon: 'css3' }
    ],
    frameworks: [
      { name: 'PyTorch', level: 'Expert', icon: 'pytorch' },
      { name: 'TensorFlow', level: 'Proficient', icon: 'tensorflow' },
      { name: 'React', level: 'Intermediate', icon: 'react' },
      { name: 'Node.js / Express', level: 'Proficient', icon: 'nodejs' },
      { name: 'FastAPI', level: 'Proficient', icon: 'fastapi' },
      { name: 'NumPy', level: 'Expert', icon: 'numpy' },
      { name: 'pandas', level: 'Expert', icon: 'pandas' },
      { name: 'Matplotlib', level: 'Expert', icon: 'chart' }
    ],
    aiMl: [
      { name: 'Deep Learning & CNNs', icon: 'brain' },
      { name: 'LSTM & BiLSTM', icon: 'network' },
      { name: 'ResNet & Vision Backbones', icon: 'eye' },
      { name: 'Attention Mechanisms', icon: 'focus' },
      { name: 'Neural ODEs', icon: 'function' },
      { name: 'Ensemble Learning', icon: 'layers' },
      { name: 'Time-Series Forecasting', icon: 'trending-up' },
      { name: 'Signal & Audio Processing', icon: 'activity' },
      { name: 'YOLO Detection', icon: 'scan' }
    ],
    tools: [
      { name: 'Git & GitHub', icon: 'github' },
      { name: 'Docker', icon: 'box' },
      { name: 'VS Code', icon: 'code' },
      { name: 'Jupyter & Colab', icon: 'book' },
      { name: 'Postman', icon: 'send' },
      { name: 'Linux / Bash', icon: 'terminal' }
    ],
    languagesSpoken: [
      { language: 'English', proficiency: 'Fluent' },
      { language: 'Tamil', proficiency: 'Native' }
    ],
    strengths: [
      'Quick Learner',
      'Analytical Thinking',
      'Problem Solving',
      'Deep AI Interest',
      'Research Rigor'
    ]
  }
};

// ================= API ROUTES =================

// 1. Profile Endpoint
app.get('/api/profile', (req, res) => {
  res.json({
    success: true,
    data: resumeProfile
  });
});

// 2. High-Level Stats Endpoint
app.get('/api/stats', (req, res) => {
  try {
    const stats = db.getStats();
    res.json({
      success: true,
      data: stats
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// 3. Projects Endpoints (CRUD)
app.get('/api/projects', (req, res) => {
  try {
    const { category } = req.query;
    const projects = db.getAllProjects(category);
    
    // Parse json details string back into array
    const formatted = projects.map(p => {
      let details = [];
      try {
        details = JSON.parse(p.details);
      } catch (e) {
        details = [p.details];
      }
      return {
        ...p,
        details
      };
    });

    res.json({
      success: true,
      count: formatted.length,
      data: formatted
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.get('/api/projects/:id', (req, res) => {
  try {
    const project = db.getProjectById(req.params.id);
    if (!project) {
      return res.status(404).json({ success: false, error: 'Project not found' });
    }
    let details = [];
    try {
      details = JSON.parse(project.details);
    } catch (e) {
      details = [project.details];
    }
    res.json({
      success: true,
      data: { ...project, details }
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.post('/api/projects', (req, res) => {
  try {
    const { title, category, summary, details, tech_stack } = req.body;
    if (!title || !category || !summary) {
      return res.status(400).json({
        success: false,
        error: 'title, category, and summary are required fields.'
      });
    }
    const created = db.createProject(req.body);
    res.status(201).json({
      success: true,
      message: 'Project created successfully in database.',
      data: created
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.put('/api/projects/:id', (req, res) => {
  try {
    const updated = db.updateProject(req.params.id, req.body);
    if (!updated) {
      return res.status(404).json({ success: false, error: 'Project not found' });
    }
    res.json({
      success: true,
      message: 'Project updated successfully.',
      data: updated
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.delete('/api/projects/:id', (req, res) => {
  try {
    const deleted = db.deleteProject(req.params.id);
    if (!deleted) {
      return res.status(404).json({ success: false, error: 'Project not found' });
    }
    res.json({
      success: true,
      message: 'Project deleted successfully.',
      data: deleted
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// 4. Research / Publications Endpoint
app.get('/api/publications', (req, res) => {
  try {
    const publications = db.getPublications();
    res.json({
      success: true,
      data: publications
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// 5. Contact Form Submission
app.post('/api/contact', (req, res) => {
  try {
    const { name, email, subject, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        error: 'Name, email, and message are required.'
      });
    }

    // Email format regex validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        error: 'Please provide a valid email address.'
      });
    }

    const saved = db.saveContactMessage({
      name: name.trim(),
      email: email.trim(),
      subject: (subject || 'General Inquiry').trim(),
      message: message.trim()
    });

    res.status(201).json({
      success: true,
      message: `Thank you, ${name}! Your message has been received and saved. Archand will get back to you shortly.`,
      data: saved
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.get('/api/contact', (req, res) => {
  try {
    const messages = db.getAllMessages();
    res.json({
      success: true,
      count: messages.length,
      data: messages
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// 6. Health & Architecture Info Endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'online',
    timestamp: new Date().toISOString(),
    backend: 'Node.js & Express.js',
    database: 'SQLite (Built-in WAL mode) / Schema ready for MySQL, PostgreSQL, MongoDB',
    owner: 'Archand S - B.Tech AI (Quantum Technologies)'
  });
});

// Fallback to index.html for SPA routes
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Export Express app for Vercel Serverless Functions
module.exports = app;

// Start Server locally if not running in Vercel serverless environment
if (!process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`====================================================`);
    console.log(`🚀 Archand S Portfolio Server running on port ${PORT}`);
    console.log(`📍 Web UI: http://localhost:${PORT}`);
    console.log(`📍 API Endpoints: http://localhost:${PORT}/api/projects`);
    console.log(`====================================================`);
  });
}
