require('dotenv').config();

const express = require('express');
const { MongoClient } = require('mongodb');

const app = express();
const PORT = process.env.PORT || 3000;
const uri = process.env.MONGODB_URI;

const client = new MongoClient(uri);

app.get('/', (req, res) => {
  res.send('Node.js + MongoDB Atlas OK');
});

app.get('/tasks', async (req, res) => {
  try {
    await client.connect();
    const db = client.db();
    const col = db.collection('tasks');
    const tasks = await col.find().toArray();
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
