import express from 'express';
import token from 'jsonwebtoken';

const PORT = 3000;
const app = express();

app.get('/', (req, res) => {
  res.json({
    message: 'Hello World',
  });
});

app.get('/token', (req, res) => {
  const payload = { user: 'Shayan' };
  const secret = 'shayan';     
  const jwt = token.sign(payload, secret);
  res.json({ token: jwt });
});
app.get('/verify', (req, res) => {
  const token = req.headers['authorization'];
  const secret = 'shayan';
  try {
    const decoded = token.verify(token, secret);    
    res.json({ valid: true, decoded });
  } catch (error) {
    res.status(401).json({ valid: false, message: 'Invalid token' });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});