'use strict';

const express = require('express');
const router = express.Router();
const { connectToNetwork } = require('../fabric/fabricConnection');

// Add a patient record
router.post('/addRecord', async (req, res) => {
    try {
        const { patientID, name, diagnosis, doctor, date } = req.body;
        console.log(`Received request to add record for patient ${patientID}`);
        if (!patientID || !name || !diagnosis || !doctor || !date) {
            return res.status(400).json({ error: 'All fields are required' });
        }

        const { gateway, contract } = await connectToNetwork();
        console.log(`Submitting transaction to add record for patient ${patientID}`);
        
        await contract.submitTransaction('addRecord', patientID, name, diagnosis, doctor, date);
        console.log(`Transaction to add record for patient ${patientID} submitted successfully`);
        await gateway.disconnect();

        res.status(200).json({ message: `Record for patient ${patientID} added successfully` });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get a patient record
router.get('/getRecord/:patientID', async (req, res) => {
    try {
        const { patientID } = req.params;

        const { gateway, contract } = await connectToNetwork();
        const result = await contract.evaluateTransaction('getRecord', patientID);
        await gateway.disconnect();

        res.status(200).json(JSON.parse(result.toString()));

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Update a patient record
router.put('/updateRecord', async (req, res) => {
    try {
        const { patientID, diagnosis, doctor, date } = req.body;

        if (!patientID || !diagnosis || !doctor || !date) {
            return res.status(400).json({ error: 'All fields are required' });
        }

        const { gateway, contract } = await connectToNetwork();
        await contract.submitTransaction('updateRecord', patientID, diagnosis, doctor, date);
        await gateway.disconnect();

        res.status(200).json({ message: `Record for patient ${patientID} updated successfully` });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Grant doctor access
router.post('/grantAccess', async (req, res) => {
    try {
        const { patientID, doctorID } = req.body;

        if (!patientID || !doctorID) {
            return res.status(400).json({ error: 'patientID and doctorID are required' });
        }

        const { gateway, contract } = await connectToNetwork();
        await contract.submitTransaction('grantAccess', patientID, doctorID);
        await gateway.disconnect();

        res.status(200).json({ message: `Access granted to doctor ${doctorID} for patient ${patientID}` });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Revoke doctor access
router.post('/revokeAccess', async (req, res) => {
    try {
        const { patientID, doctorID } = req.body;

        if (!patientID || !doctorID) {
            return res.status(400).json({ error: 'patientID and doctorID are required' });
        }

        const { gateway, contract } = await connectToNetwork();
        await contract.submitTransaction('revokeAccess', patientID, doctorID);
        await gateway.disconnect();

        res.status(200).json({ message: `Access revoked from doctor ${doctorID} for patient ${patientID}` });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Check doctor access
router.get('/checkAccess/:patientID/:doctorID', async (req, res) => {
    try {
        const { patientID, doctorID } = req.params;

        const { gateway, contract } = await connectToNetwork();
        const result = await contract.evaluateTransaction('checkAccess', patientID, doctorID);
        await gateway.disconnect();

        res.status(200).json({ hasAccess: result.toString() === 'true' });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get record history
router.get('/getHistory/:patientID', async (req, res) => {
    try {
        const { patientID } = req.params;

        const { gateway, contract } = await connectToNetwork();
        const result = await contract.evaluateTransaction('getHistory', patientID);
        await gateway.disconnect();

        res.status(200).json(JSON.parse(result.toString()));

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;