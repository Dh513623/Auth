import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import authRoutes from './routes/authRoutes.js';
import { connectDB } from './config/db.js';
import User from './models/User.js';
import { protect } from './middleware/authMiddleware.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());

app.use('/api/auth', authRoutes);

app.get('/api/protected', protect, (req, res) => {
  res.json({ message: 'This route is protected by JWT authentication.' });
});

const seedDefaultUser = async () => {
  const email = 'demo@learningapp.com';
  const existingUser = await User.findOne({ email });
  if (!existingUser) {
    const password = await bcrypt.hash('Demo1234!', 12);
    await User.create({ name: 'Demo Learner', email, password });
    console.log('Seeded default user:', email);
  }
};

connectDB()
  .then(async () => {
    await seedDefaultUser();
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error('Database connection failed:', error);
    process.exit(1);
  });
