import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import authRoutes from './routes/authRoutes.js';

// Load env variables
dotenv.config();

const app = express();



// Middleware
app.use(cors());
app.use(express.json());

// Connect MongoDB
connectDB();

// Routes
app.use('/api/auth', authRoutes); 

// Test API
app.get('/', (req, res) => {
  res.json({ message: "API working successfully!" });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});


// app.get('/api/cart', authMiddleware, (req, res) => {
//    res.json({ message: 'Cart accessed', user: req.user });
// });