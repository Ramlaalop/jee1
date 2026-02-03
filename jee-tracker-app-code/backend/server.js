const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const http = require('http');
const { Server } = require('socket.io');
const dotenv = require('dotenv');
const helmet = require('helmet');
const path = require('path');

// Load environment variables
dotenv.config();

const app = express();
const server = http.createServer(app);

// Middleware
app.use(cors());
app.use(express.json());
app.use(helmet({
  contentSecurityPolicy: false, // Disable CSP for simplicity in development/demo
}));

// Serve static files from the React app
app.use(express.static(path.join(__dirname, '../dist')));

// Database Connection
const connectDB = require('./config/db');
connectDB();

// Socket.io Setup
const io = new Server(server, {
  cors: {
    origin: "*", 
    methods: ["GET", "POST"]
  }
});

// Socket Logic
io.on('connection', (socket) => {
  console.log('New client connected:', socket.id);

  socket.on('join-squad', (squadId) => {
    socket.join(squadId);
  });

  socket.on('send-message', (data) => {
    io.to(data.squadId).emit('new-message', data);
  });

  socket.on('start-studying', (data) => {
    socket.broadcast.emit('user-started-studying', data);
  });

  socket.on('stop-studying', (data) => {
    socket.broadcast.emit('user-stopped-studying', data);
  });

  socket.on('task-completed', (data) => {
    socket.broadcast.emit('user-completed-task', data);
  });
  
  socket.on('typing', (data) => {
      socket.broadcast.to(data.squadId).emit('user-typing', data);
  });

  socket.on('disconnect', () => {
    console.log('Client disconnected');
  });
});

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/tasks', require('./routes/tasks'));
app.use('/api/study', require('./routes/study'));
app.use('/api/chat', require('./routes/chat'));
app.use('/api/leaderboard', require('./routes/leaderboard'));
app.use('/api/achievements', require('./routes/achievements'));
app.use('/api/users', require('./routes/users'));

// The "catchall" handler: for any request that doesn't
// match one above, send back React's index.html file.
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../dist', 'index.html'));
});

// Error Handling Middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send('Something broke!');
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
