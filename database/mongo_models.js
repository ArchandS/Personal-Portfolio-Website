// ===================================================================
// MongoDB Mongoose Schemas & Models for Archand S Personal Portfolio
// ===================================================================
// To use MongoDB:
// 1. npm install mongoose
// 2. Set environment variable: DB_CLIENT=mongodb
// 3. Set MONGO_URI=mongodb://localhost:27017/portfolio_db
// ===================================================================

const mongoose = require('mongoose');

const ProjectSchema = new mongoose.Schema({
  title: { type: String, required: true },
  category: { type: String, required: true, index: true },
  summary: { type: String, required: true },
  details: [{ type: String }],
  tech_stack: { type: String, required: true },
  year: { type: String, required: true },
  metrics: { type: String },
  github_url: { type: String, default: 'https://github.com/ArchandS' },
  demo_url: { type: String, default: '#' },
  featured: { type: Boolean, default: true, index: true },
  created_at: { type: Date, default: Date.now }
});

const ContactMessageSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  subject: { type: String, required: true },
  message: { type: String, required: true },
  status: { type: String, default: 'unread' },
  created_at: { type: Date, default: Date.now }
});

const PublicationSchema = new mongoose.Schema({
  title: { type: String, required: true },
  authors: { type: String, required: true },
  venue: { type: String, required: true },
  status: { type: String, required: true },
  year: { type: String, required: true },
  description: { type: String, required: true }
});

const Project = mongoose.models.Project || mongoose.model('Project', ProjectSchema);
const ContactMessage = mongoose.models.ContactMessage || mongoose.model('ContactMessage', ContactMessageSchema);
const Publication = mongoose.models.Publication || mongoose.model('Publication', PublicationSchema);

module.exports = {
  Project,
  ContactMessage,
  Publication
};
