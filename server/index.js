const express = require('express');
const session = require('express-session');
const bodyParser = require('body-parser');
const app = express();
const port = 3001;

// Middleware
app.use(bodyParser.json());
app.use(session({
  secret: 'harnas_secret_key',
  resave: false,
  saveUninitialized: true,
  cookie: { secure: false } // Set "secure: true" in production with HTTPS
}));

// In-memory user storage
const users = {};

// Routes
app.post('/register', (req, res) => {
  const { username } = req.body;

  if (!username) {
    return res.status(400).json({ message: 'Username is required' });
  }

  if (users[username]) {
    return res.status(400).json({ message: 'Username already exists' });
  }

  users[username] = { username };
  req.session.user = username;

  res.status(201).json({ message: 'User registered successfully', username });
});

app.get('/session', (req, res) => {
  if (req.session.user) {
    res.json({ loggedIn: true, username: req.session.user });
  } else {
    res.json({ loggedIn: false });
  }
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});