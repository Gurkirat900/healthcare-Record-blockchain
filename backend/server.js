'use strict';

const express = require('express');
const cors = require('cors');
const healthRoutes = require('./routes/health');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/health', healthRoutes);

// Health check
app.get('/', (req, res) => {
    res.json({ message: 'Healthcare Blockchain Backend is running!' });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
    console.log('Available endpoints:');
    console.log('  POST   /api/health/addRecord');
    console.log('  GET    /api/health/getRecord/:patientID');
    console.log('  PUT    /api/health/updateRecord');
    console.log('  POST   /api/health/grantAccess');
    console.log('  POST   /api/health/revokeAccess');
    console.log('  GET    /api/health/checkAccess/:patientID/:doctorID');
    console.log('  GET    /api/health/getHistory/:patientID');
});