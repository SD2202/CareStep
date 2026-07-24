import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

// Import routes
import doctorRoutes from './routes/doctors.js';
import caretakerRoutes from './routes/caretakers.js';
import bloodBankRoutes from './routes/bloodbank.js';
import sosRoutes from './routes/sos.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes Hookup
app.use('/api/doctors', doctorRoutes);
app.use('/api/caretakers', caretakerRoutes);
app.use('/api/bloodbank', bloodBankRoutes);
app.use('/api/sos', sosRoutes);

// Base Route status check
app.get('/', (req, res) => {
  res.json({
    status: 'online',
    message: 'CareStep Premium Healthcare Portal API Server',
    context: 'Indian (Bengaluru)',
    timestamp: new Date()
  });
});

// Start Server listening
app.listen(PORT, () => {
  console.log(`CareStep Backend server listening on port ${PORT}`);
});
