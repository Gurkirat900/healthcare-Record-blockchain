// This is just a placeholder file to indicate that the chaincode for the health record system is located in this directory. The actual implementation of the chaincode would be in separate files within a diffrent repo.
'use strict';

const { Contract } = require('fabric-contract-api');

class HealthcareContract extends Contract {

    // Add a new patient record (only admin/hospital)
    async addRecord(ctx, patientID, name, diagnosis, doctor, date) {
        const existing = await ctx.stub.getState(patientID);
        if (existing && existing.length > 0) {
            throw new Error(`Record for patient ${patientID} already exists`);
        }

        const record = {
            patientID,
            name,
            diagnosis,
            doctor,
            date,
            accessList: []
        };

        await ctx.stub.putState(patientID, Buffer.from(JSON.stringify(record)));
        return JSON.stringify(record);
    }

    // Get a patient record
    async getRecord(ctx, patientID) {
        const data = await ctx.stub.getState(patientID);
        if (!data || data.length === 0) {
            throw new Error(`Record for patient ${patientID} not found`);
        }
        return data.toString();
    }

    // Update a patient record
    async updateRecord(ctx, patientID, diagnosis, doctor, date) {
        const data = await ctx.stub.getState(patientID);
        if (!data || data.length === 0) {
            throw new Error(`Record for patient ${patientID} not found`);
        }

        const record = JSON.parse(data.toString());
        record.diagnosis = diagnosis;
        record.doctor = doctor;
        record.date = date;

        await ctx.stub.putState(patientID, Buffer.from(JSON.stringify(record)));
        return JSON.stringify(record);
    }

    // Grant doctor access to a patient record
    async grantAccess(ctx, patientID, doctorID) {
        const data = await ctx.stub.getState(patientID);
        if (!data || data.length === 0) {
            throw new Error(`Record for patient ${patientID} not found`);
        }

        const record = JSON.parse(data.toString());
        if (!record.accessList.includes(doctorID)) {
            record.accessList.push(doctorID);
        }

        await ctx.stub.putState(patientID, Buffer.from(JSON.stringify(record)));
        return JSON.stringify(record);
    }

    // Revoke doctor access
    async revokeAccess(ctx, patientID, doctorID) {
        const data = await ctx.stub.getState(patientID);
        if (!data || data.length === 0) {
            throw new Error(`Record for patient ${patientID} not found`);
        }

        const record = JSON.parse(data.toString());
        record.accessList = record.accessList.filter(id => id !== doctorID);

        await ctx.stub.putState(patientID, Buffer.from(JSON.stringify(record)));
        return JSON.stringify(record);
    }

    // Check if doctor has access
    async checkAccess(ctx, patientID, doctorID) {
        const data = await ctx.stub.getState(patientID);
        if (!data || data.length === 0) {
            throw new Error(`Record for patient ${patientID} not found`);
        }

        const record = JSON.parse(data.toString());
        return record.accessList.includes(doctorID) ? 'true' : 'false';
    }

    // Get full access history of a patient record
    async getHistory(ctx, patientID) {
        const iterator = await ctx.stub.getHistoryForKey(patientID);
        const history = [];

        while (true) {
            const result = await iterator.next();
            if (result.done) break;
            history.push({
                txID: result.value.txId,
                value: JSON.parse(result.value.value.toString())
            });
        }

        return JSON.stringify(history);
    }
}

module.exports = HealthcareContract;