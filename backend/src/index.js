require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

const app = express();
app.use(cors());
app.use(express.json());

const port = process.env.PORT || 5000;

connectDB(process.env.MONGO_URI).then(() => {
  console.log('Mongo connected');
  // routes
  app.use('/api/auth', require('./routes/auth'));
  app.use('/api/quizzes', require('./routes/quizzes'));
  app.use('/api/results', require('./routes/results'));

  app.listen(port, () => console.log(`Server running on ${port}`));
}).catch(err => {
  console.error('DB connect error', err);
});
