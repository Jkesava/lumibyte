const express = require('express');
const { v4: uuidv4 } = require('uuid');
const fs = require('fs');
const path = require('path');
const router = express.Router();

const dataPath = path.join(__dirname, '../data/sessions.json');

function loadSessions() {
  return JSON.parse(fs.readFileSync(dataPath));
}
function saveSessions(sessions) {
  fs.writeFileSync(dataPath, JSON.stringify(sessions, null, 2));
}

// 1. Create new chat/session
router.post('/', (req, res) => {
  const sessions = loadSessions();
  const sessionId = uuidv4();
  const newSession = { id: sessionId, title: "New Chat", history: [] };
  sessions.sessions.push(newSession);
  saveSessions(sessions);
  res.json({ sessionId });
});

// 2. List all sessions
router.get('/', (req, res) => {
  const sessions = loadSessions();
  res.json(sessions.sessions.map(({ id, title }) => ({ id, title })));
});

// 3. Fetch chat history of a session
router.get('/:sessionId', (req, res) => {
  const { sessionId } = req.params;
  const sessions = loadSessions();
  const session = sessions.sessions.find(sess => sess.id === sessionId);
  if (!session) return res.status(404).json({ error: "Session not found" });
  res.json(session);
});

// 4. Ask question within a session
router.post('/:sessionId/questions', (req, res) => {
  const { sessionId } = req.params;
  const { question } = req.body;
  const sessions = loadSessions();
  const session = sessions.sessions.find(sess => sess.id === sessionId);
  if (!session) return res.status(404).json({ error: "Session not found" });

  // Dummy answer
  const dummyAnswer = {
    description: "This is a demo answer from the API.",
    table: [
      ["Field", "Value"],
      ["Question", question],
      ["Demo Field", "Demo Value"]
    ]
  };
  session.history.push({ question, answer: dummyAnswer, feedback: null });
  saveSessions(sessions);
  res.json({ answer: dummyAnswer });
});

// 5. Add feedback
router.post('/:sessionId/questions/:index/feedback', (req, res) => {
  const { sessionId, index } = req.params;
  const { feedback } = req.body; // 'like' or 'dislike'
  const sessions = loadSessions();
  const session = sessions.sessions.find(sess => sess.id === sessionId);
  if (!session) return res.status(404).json({ error: "Session not found" });
  if (!session.history[index]) return res.status(404).json({ error: "Answer not found" });

  session.history[index].feedback = feedback;
  saveSessions(sessions);
  res.json({ success: true });
});

module.exports = router;

