const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const tasksRouter = require('./routes/tasks');

const app = express();

// middleware
app.use(cors());
app.use(bodyParser.json());

// routes
app.use('/api/tasks', tasksRouter);

// health check
app.get('/', (req, res) => res.send('Task API is running'));

// error handling fallback
app.use((err, req, res, next) => {
  console.error(err.stack || err);
  res.status(500).json({ error: 'Internal Server Error' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`);
});
