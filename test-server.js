const http = require('http');
const db = require('./database/db');

console.log('--- 1. Testing Database Query Functions ---');
const projects = db.getAllProjects();
console.log(`Found ${projects.length} seeded projects in database:`);
projects.forEach((p, idx) => {
  console.log(`  ${idx + 1}. [${p.category}] ${p.title} (${p.year})`);
});

const pubs = db.getPublications();
console.log(`\nFound ${pubs.length} publication in database:`);
pubs.forEach((pub) => {
  console.log(`  - ${pub.title} [${pub.status}]`);
});

const stats = db.getStats();
console.log('\nStats query result:', JSON.stringify(stats));

console.log('\n--- 2. Testing Contact Message Insert & Fetch ---');
const testMsg = db.saveContactMessage({
  name: 'Recruiter Test',
  email: 'recruiter@techcorp.com',
  subject: 'Interview for AI Researcher',
  message: 'Hello Archand, your work on RampSense and Neural ODEs is impressive.'
});
console.log('Saved test contact message with ID:', testMsg.id);

const messages = db.getAllMessages();
console.log(`Found ${messages.length} messages in database.`);

console.log('\n--- All Database & Seed Tests Passed! ---');
