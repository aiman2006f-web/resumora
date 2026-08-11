const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const app = express();
const uploadDir = path.join(__dirname, 'uploads');
fs.mkdirSync(uploadDir, { recursive: true });
const upload = multer({ dest: uploadDir, limits: { fileSize: 8 * 1024 * 1024 } });
const feedback = [];

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

function buildReview(text = '') {
  const words = text.trim().split(/\s+/).filter(Boolean);
  const lower = text.toLowerCase();
  const flags = [];
  if (words.length < 180) flags.push('Your resume looks brief. Add measurable impact and context to each role.');
  if (!/\d+[%+]?/.test(text)) flags.push('Add numbers where possible: revenue, time saved, users served, or delivery speed.');
  if (!/(linkedin|github|portfolio)/.test(lower)) flags.push('Include a LinkedIn, GitHub, or portfolio link if it strengthens your profile.');
  if (!/(led|built|delivered|improved|increased|reduced|launched)/.test(lower)) flags.push('Start experience bullets with decisive action verbs.');
  return {
    score: Math.min(96, Math.max(54, 58 + Math.min(words.length, 500) / 12 + (flags.length === 0 ? 12 : 0))),
    words: words.length,
    flags,
    strengths: ['Clear, skimmable structure', words.length > 250 ? 'Useful level of detail' : 'Concise starting point', /\d/.test(text) ? 'Includes measurable evidence' : 'Ready for quantified outcomes'],
    keywords: ['stakeholder management', 'cross-functional collaboration', 'data-driven', 'project delivery', 'process improvement', 'strategic planning']
  };
}

app.post('/api/upload', upload.single('resume'), (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'Please attach a resume file.' });
  const allowed = ['.pdf', '.doc', '.docx', '.txt'];
  const ext = path.extname(req.file.originalname).toLowerCase();
  if (!allowed.includes(ext)) return res.status(400).json({ error: 'Upload a PDF, DOC, DOCX, or TXT file.' });
  res.json({ fileName: req.file.originalname, message: 'Resume received securely. Add its text below for the most precise review.' });
});

app.post('/api/analyze', (req, res) => {
  const resumeText = typeof req.body?.resumeText === 'string' ? req.body.resumeText : '';
  res.json(buildReview(resumeText));
});

app.post('/api/coach', (req, res) => {
  const question = typeof req.body?.question === 'string' ? req.body.question.trim() : '';
  if (!question) return res.status(400).json({ error: 'Ask a question to get coaching.' });
  res.json({ answer: `A strong way to approach this: focus on the result first, then name the skill and context. For “${question}”, try a bullet like: “Improved [outcome] by [metric] through [specific action], partnering with [team/stakeholder].” Keep it truthful, concrete, and tailored to the role.` });
});

app.post('/api/feedback', (req, res) => {
  const { name = '', email = '', message = '' } = req.body || {};
  if (!String(message).trim()) return res.status(400).json({ error: 'A feedback message is required.' });
  feedback.push({ name: String(name), email: String(email), message: String(message), receivedAt: new Date().toISOString() });
  res.status(201).json({ message: 'Feedback received. Thank you.' });
});

app.use((err, req, res, next) => {
  console.error(err);
  if (err.code === 'LIMIT_FILE_SIZE') return res.status(400).json({ error: 'File is over the 8 MB limit.' });
  res.status(500).json({ error: 'Something went wrong. Please try again.' });
});

app.listen(process.env.PORT || 3000, () => console.log('Resume AI running on http://localhost:3000'));
