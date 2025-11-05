require('dotenv').config();
const userRoutes = require('./routes/userRoutes');
const express = require('express');
const connectDB = require('./config/db');


const server = express();

server.use(express.json());

connectDB();

server.use('/users', userRoutes);



const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`Server running on  http://localhost:${PORT}`);
});

