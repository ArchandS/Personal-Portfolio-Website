-- ===================================================================
-- PostgreSQL Database Schema for Archand S Personal Portfolio
-- ===================================================================
-- To initialize in PostgreSQL:
-- 1. psql -U postgres
-- 2. CREATE DATABASE portfolio_db;
-- 3. \c portfolio_db
-- 4. \i postgres_schema.sql
-- ===================================================================

DROP TABLE IF EXISTS contact_messages CASCADE;
DROP TABLE IF EXISTS publications CASCADE;
DROP TABLE IF EXISTS projects CASCADE;

-- Projects Table
CREATE TABLE projects (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  category VARCHAR(100) NOT NULL,
  summary TEXT NOT NULL,
  details JSONB NOT NULL,
  tech_stack VARCHAR(255) NOT NULL,
  year VARCHAR(20) NOT NULL,
  metrics VARCHAR(255),
  github_url VARCHAR(255) DEFAULT 'https://github.com/ArchandS',
  demo_url VARCHAR(255) DEFAULT '#',
  featured SMALLINT DEFAULT 1,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_projects_category ON projects(category);
CREATE INDEX idx_projects_featured ON projects(featured);

-- Contact Form Submissions Table
CREATE TABLE contact_messages (
  id SERIAL PRIMARY KEY,
  name VARCHAR(150) NOT NULL,
  email VARCHAR(200) NOT NULL,
  subject VARCHAR(255) NOT NULL,
  message TEXT NOT NULL,
  status VARCHAR(50) DEFAULT 'unread',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Publications Table
CREATE TABLE publications (
  id SERIAL PRIMARY KEY,
  title VARCHAR(300) NOT NULL,
  authors VARCHAR(255) NOT NULL,
  venue VARCHAR(200) NOT NULL,
  status VARCHAR(100) NOT NULL,
  year VARCHAR(20) NOT NULL,
  description TEXT NOT NULL
);

-- Seed Initial Projects
INSERT INTO projects (title, category, summary, details, tech_stack, year, metrics, github_url, demo_url, featured)
VALUES
(
  'RampSense: Ramp-Aware LSTM Forecasting for PV and Wind Power',
  'Time-Series & Forecasting',
  'Adapted an IEEE Access ramp-forecasting architecture for high-resolution PV (525K rows) and wind SCADA (105K rows) data.',
  '[
    "Adapted a published IEEE Access ramp-forecasting method to new PV (525K rows) and wind SCADA (105K rows) datasets, where MSE-trained LSTMs detected almost no ramp events.",
    "Built a leakage-free pipeline (chronological splits, train-only scaling, validation-only thresholds, single test run) with a combined MSE + (1−F1) objective trained via Adam and Particle Swarm Optimization.",
    "Raised wind ramp F1 from ~0% to 45.6% (10 seeds) and PV average precision from 0.167 to 0.290; a signed loss improved ramp-direction accuracy from 54% to 66–69%."
  ]'::jsonb,
  'Python, PyTorch, LSTM, PSO, Scikit-learn, Pandas',
  '2026',
  'F1: 45.6% (from ~0%) | AP: 0.290 | Accuracy: 69%',
  'https://github.com/ArchandS',
  '#',
  1
),
(
  'Dual-Branch Ensemble for Respiratory Sound Cycle Classification',
  'Audio & Deep Learning',
  'Deep learning ensemble fusing 1D raw waveform and 2D log-mel spectrogram features to classify 6,898 ICBHI breathing cycles.',
  '[
    "Classified 6,898 breathing cycles from the ICBHI 2017 dataset into four classes (Normal, Crackles, Wheezes, Both) using a patient-grouped train/validation/test split.",
    "Built a waveform branch (1D CNN + BiLSTM + attention) and a log-mel spectrogram branch (pretrained ResNet18 + spatial attention), fused by soft voting.",
    "Handled severe class imbalance with class-weighted loss and visualized attention heat-maps for clinical interpretability."
  ]'::jsonb,
  'Python, PyTorch, 1D CNN, BiLSTM, ResNet18, Attention, Torchaudio',
  '2026',
  '6,898 cycles | 4-class ICBHI | Soft Voting Ensemble',
  'https://github.com/ArchandS',
  '#',
  1
),
(
  'SSFP: Sloppiness-Guided Search-Space Failure Pruning',
  'Neural ODEs & Optimization',
  'Continuous-depth Neural ODE runner with failure predictor and sloppiness analysis to prune unviable hyperparameter trajectories.',
  '[
    "Built a Neural ODE runner and a classifier predicting failure probability pfail(x) from hyperparameters (learning rate, solver tolerance, network width/depth) to prune runs likely to fail (NaN, solver error, NFE/time overrun).",
    "Applied sloppiness analysis (stiff vs. sloppy directions of the learned risk surface) to guide exploration, with audits to verify pruning decisions."
  ]'::jsonb,
  'Python, PyTorch, Neural ODE, SciPy, Hyperparameter Optimization',
  '2026',
  'Proactive Failure Pruning | Stiff/Sloppy Eigenspace Analysis',
  'https://github.com/ArchandS',
  '#',
  1
),
(
  'Classical vs ML-Based AM Demodulation',
  'Signal Processing & ML',
  'Comparative benchmark between classical signal envelope detection and learned neural demodulation under noise.',
  '[
    "Compared traditional amplitude demodulation techniques (envelope detectors, coherent demodulation) with machine learning-based approaches.",
    "Analyzed performance differences, signal accuracy (SNR/BER metrics), and computational trade-offs for edge and embedded signal decoding."
  ]'::jsonb,
  'Python, Machine Learning, Signal Processing, NumPy, Matplotlib',
  '2025',
  'Comprehensive SNR & Computational Trade-off Benchmark',
  'https://github.com/ArchandS',
  '#',
  0
),
(
  'Shortest and Safest Path using Dijkstra’s Algorithm',
  'Algorithms & Optimization',
  'Dual-objective graph routing engine balancing minimum travel distance with safety scores for real-world route planning.',
  '[
    "Implemented Dijkstra’s algorithm to find the shortest and safest path in a graph-based system.",
    "Focused on algorithmic optimization, multi-criteria edge weighting, and execution efficiency for real-world navigation networks."
  ]'::jsonb,
  'Python, Graph Theory, Data Structures & Algorithms, Network Analysis',
  '2025',
  'Dual-Objective Route Optimization | O(E + V log V)',
  'https://github.com/ArchandS',
  '#',
  0
);

-- Seed Publications
INSERT INTO publications (title, authors, venue, status, year, description)
VALUES (
  'Lightweight Edge AI Enabled Multi Scale Detection for Automated Solar Photovoltaic Fault Localization on Embedded Edge Devices',
  'Archand S, et al.',
  'Elsevier Journal',
  'Submitted (Under Review)',
  '2026',
  'Novel lightweight multi-scale deep learning framework engineered for automated fault detection and localization in solar photovoltaic modules, optimized to run on low-power embedded edge devices.'
);
