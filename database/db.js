const path = require('path');
const fs = require('fs');
const { DatabaseSync } = require('node:sqlite');

// Ensure data directory exists
// On Vercel serverless environments, the root filesystem is read-only except /tmp
const isVercel = !!process.env.VERCEL;
const dataDir = isVercel ? '/tmp' : path.join(__dirname, '..', 'data');

if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const dbPath = path.join(dataDir, 'portfolio.db');

// If running on Vercel and pre-seeded database exists in project, copy it to /tmp
if (isVercel) {
  const sourceDb = path.join(__dirname, '..', 'data', 'portfolio.db');
  if (fs.existsSync(sourceDb) && !fs.existsSync(dbPath)) {
    try {
      fs.copyFileSync(sourceDb, dbPath);
    } catch (e) {
      console.warn('Could not copy initial db to /tmp, will re-seed:', e);
    }
  }
}

const db = new DatabaseSync(dbPath);

// Enable WAL mode & foreign keys for high performance
db.exec('PRAGMA journal_mode = WAL;');
db.exec('PRAGMA foreign_keys = ON;');

// Initialize tables
function initializeDatabase() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS projects (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      category TEXT NOT NULL,
      summary TEXT NOT NULL,
      details TEXT NOT NULL,
      tech_stack TEXT NOT NULL,
      year TEXT NOT NULL,
      metrics TEXT,
      github_url TEXT,
      demo_url TEXT,
      featured INTEGER DEFAULT 1,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS contact_messages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      subject TEXT NOT NULL,
      message TEXT NOT NULL,
      status TEXT DEFAULT 'unread',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS publications (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      authors TEXT NOT NULL,
      venue TEXT NOT NULL,
      status TEXT NOT NULL,
      year TEXT NOT NULL,
      description TEXT NOT NULL
    );
  `);

  // Check if projects table is empty, if so seed it
  const projectCount = db.prepare('SELECT COUNT(*) as count FROM projects').get().count;
  if (projectCount === 0) {
    seedInitialData();
  }
}

function seedInitialData() {
  console.log('Seeding initial resume projects and publication data into database...');

  const insertProject = db.prepare(`
    INSERT INTO projects (title, category, summary, details, tech_stack, year, metrics, github_url, demo_url, featured)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  const initialProjects = [
    {
      title: 'RampSense: Ramp-Aware LSTM Forecasting for PV and Wind Power',
      category: 'Time-Series & Forecasting',
      summary: 'Adapted an IEEE Access ramp-forecasting architecture for high-resolution PV (525K rows) and wind SCADA (105K rows) data.',
      details: JSON.stringify([
        'Adapted a published IEEE Access ramp-forecasting method to new PV (525K rows) and wind SCADA (105K rows) datasets, where MSE-trained LSTMs detected almost no ramp events.',
        'Built a leakage-free pipeline (chronological splits, train-only scaling, validation-only thresholds, single test run) with a combined MSE + (1−F1) objective trained via Adam and Particle Swarm Optimization.',
        'Raised wind ramp F1 from ~0% to 45.6% (10 seeds) and PV average precision from 0.167 to 0.290; a signed loss improved ramp-direction accuracy from 54% to 66–69%.'
      ]),
      tech_stack: 'Python, PyTorch, LSTM, PSO, Scikit-learn, Pandas',
      year: '2026',
      metrics: 'F1: 45.6% (from ~0%) | AP: 0.290 | Accuracy: 69%',
      github_url: 'https://github.com/ArchandS',
      demo_url: '#',
      featured: 1
    },
    {
      title: 'Dual-Branch Ensemble for Respiratory Sound Cycle Classification',
      category: 'Audio & Deep Learning',
      summary: 'Deep learning ensemble fusing 1D raw waveform and 2D log-mel spectrogram features to classify 6,898 ICBHI breathing cycles.',
      details: JSON.stringify([
        'Classified 6,898 breathing cycles from the ICBHI 2017 dataset into four classes (Normal, Crackles, Wheezes, Both) using a patient-grouped train/validation/test split.',
        'Built a waveform branch (1D CNN + BiLSTM + attention) and a log-mel spectrogram branch (pretrained ResNet18 + spatial attention), fused by soft voting.',
        'Handled severe class imbalance with class-weighted loss and visualized attention heat-maps for clinical interpretability.'
      ]),
      tech_stack: 'Python, PyTorch, 1D CNN, BiLSTM, ResNet18, Attention, Torchaudio',
      year: '2026',
      metrics: '6,898 cycles | 4-class ICBHI | Soft Voting Ensemble',
      github_url: 'https://github.com/ArchandS',
      demo_url: '#',
      featured: 1
    },
    {
      title: 'SSFP: Sloppiness-Guided Search-Space Failure Pruning',
      category: 'Neural ODEs & Optimization',
      summary: 'Continuous-depth Neural ODE runner with failure predictor and sloppiness analysis to prune unviable hyperparameter trajectories.',
      details: JSON.stringify([
        'Built a Neural ODE runner and a classifier predicting failure probability pfail(x) from hyperparameters (learning rate, solver tolerance, network width/depth) to prune runs likely to fail (NaN, solver error, NFE/time overrun).',
        'Applied sloppiness analysis (stiff vs. sloppy directions of the learned risk surface) to guide exploration, with audits to verify pruning decisions.'
      ]),
      tech_stack: 'Python, PyTorch, Neural ODE, SciPy, Hyperparameter Optimization',
      year: '2026',
      metrics: 'Proactive Failure Pruning | Stiff/Sloppy Eigenspace Analysis',
      github_url: 'https://github.com/ArchandS',
      demo_url: '#',
      featured: 1
    },
    {
      title: 'Classical vs ML-Based AM Demodulation',
      category: 'Signal Processing & ML',
      summary: 'Comparative benchmark between classical signal envelope detection and learned neural demodulation under noise.',
      details: JSON.stringify([
        'Compared traditional amplitude demodulation techniques (envelope detectors, coherent demodulation) with machine learning-based approaches.',
        'Analyzed performance differences, signal accuracy (SNR/BER metrics), and computational trade-offs for edge and embedded signal decoding.'
      ]),
      tech_stack: 'Python, Machine Learning, Signal Processing, NumPy, Matplotlib',
      year: '2025',
      metrics: 'Comprehensive SNR & Computational Trade-off Benchmark',
      github_url: 'https://github.com/ArchandS',
      demo_url: '#',
      featured: 0
    },
    {
      title: 'Shortest and Safest Path using Dijkstra’s Algorithm',
      category: 'Algorithms & Optimization',
      summary: 'Dual-objective graph routing engine balancing minimum travel distance with safety scores for real-world route planning.',
      details: JSON.stringify([
        'Implemented Dijkstra’s algorithm to find the shortest and safest path in a graph-based system.',
        'Focused on algorithmic optimization, multi-criteria edge weighting, and execution efficiency for real-world navigation networks.'
      ]),
      tech_stack: 'Python, Graph Theory, Data Structures & Algorithms, Network Analysis',
      year: '2025',
      metrics: 'Dual-Objective Route Optimization | O(E + V log V)',
      github_url: 'https://github.com/ArchandS',
      demo_url: '#',
      featured: 0
    }
  ];

  for (const p of initialProjects) {
    insertProject.run(
      p.title,
      p.category,
      p.summary,
      p.details,
      p.tech_stack,
      p.year,
      p.metrics,
      p.github_url,
      p.demo_url,
      p.featured
    );
  }

  const insertPublication = db.prepare(`
    INSERT INTO publications (title, authors, venue, status, year, description)
    VALUES (?, ?, ?, ?, ?, ?)
  `);

  insertPublication.run(
    'Lightweight Edge AI Enabled Multi Scale Detection for Automated Solar Photovoltaic Fault Localization on Embedded Edge Devices',
    'Archand S, et al.',
    'Elsevier Journal',
    'Submitted (Under Review)',
    '2026',
    'Novel lightweight multi-scale deep learning framework engineered for automated fault detection and localization in solar photovoltaic modules, optimized to run on low-power embedded edge devices.'
  );

  console.log('Database seeded successfully.');
}

initializeDatabase();

module.exports = {
  db,
  // Helper functions for API
  getAllProjects: (category) => {
    if (category && category !== 'All') {
      return db.prepare('SELECT * FROM projects WHERE category = ? ORDER BY featured DESC, id ASC').all(category);
    }
    return db.prepare('SELECT * FROM projects ORDER BY featured DESC, id ASC').all();
  },
  getProjectById: (id) => {
    return db.prepare('SELECT * FROM projects WHERE id = ?').get(id);
  },
  createProject: (data) => {
    const stmt = db.prepare(`
      INSERT INTO projects (title, category, summary, details, tech_stack, year, metrics, github_url, demo_url, featured)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    const details = typeof data.details === 'object' ? JSON.stringify(data.details) : data.details;
    const result = stmt.run(
      data.title,
      data.category,
      data.summary,
      details,
      data.tech_stack,
      data.year || '2026',
      data.metrics || '',
      data.github_url || 'https://github.com/ArchandS',
      data.demo_url || '#',
      data.featured ? 1 : 0
    );
    return db.prepare('SELECT * FROM projects WHERE id = ?').get(result.lastInsertRowid);
  },
  updateProject: (id, data) => {
    const details = typeof data.details === 'object' ? JSON.stringify(data.details) : data.details;
    db.prepare(`
      UPDATE projects SET
        title = ?, category = ?, summary = ?, details = ?, tech_stack = ?, year = ?, metrics = ?, github_url = ?, demo_url = ?, featured = ?
      WHERE id = ?
    `).run(
      data.title,
      data.category,
      data.summary,
      details,
      data.tech_stack,
      data.year,
      data.metrics,
      data.github_url,
      data.demo_url,
      data.featured ? 1 : 0,
      id
    );
    return db.prepare('SELECT * FROM projects WHERE id = ?').get(id);
  },
  deleteProject: (id) => {
    const project = db.prepare('SELECT * FROM projects WHERE id = ?').get(id);
    if (!project) return null;
    db.prepare('DELETE FROM projects WHERE id = ?').run(id);
    return project;
  },
  saveContactMessage: (data) => {
    const stmt = db.prepare(`
      INSERT INTO contact_messages (name, email, subject, message)
      VALUES (?, ?, ?, ?)
    `);
    const result = stmt.run(data.name, data.email, data.subject, data.message);
    return db.prepare('SELECT * FROM contact_messages WHERE id = ?').get(result.lastInsertRowid);
  },
  getAllMessages: () => {
    return db.prepare('SELECT * FROM contact_messages ORDER BY created_at DESC').all();
  },
  getPublications: () => {
    return db.prepare('SELECT * FROM publications ORDER BY id ASC').all();
  },
  getStats: () => {
    const projectCount = db.prepare('SELECT COUNT(*) as count FROM projects').get().count;
    const messageCount = db.prepare('SELECT COUNT(*) as count FROM contact_messages').get().count;
    const publicationCount = db.prepare('SELECT COUNT(*) as count FROM publications').get().count;
    return {
      projects: projectCount,
      messages: messageCount,
      publications: publicationCount,
      dataPointsModeled: '630K+',
      audioCyclesClassified: '6,898',
      underReviewJournals: 1
    };
  }
};
