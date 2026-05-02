# Healthcare Record Blockchain - Backend

Node.js backend connecting to Hyperledger Fabric. Exposes REST APIs for the frontend to use.

---

## Running Locally

```bash
cd backend
npm install
node server.js
```

Server runs on `http://localhost:3000`

---

## API Base URL

For development, use the ngrok URL shared by P1:
```
https://xxxx.ngrok-free.app
```

> P1 will share a new ngrok URL each session. Replace the base URL in your frontend config each time.

---

## Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Health check |
| POST | `/api/health/addRecord` | Add patient record |
| GET | `/api/health/getRecord/:patientID` | Get patient record |
| PUT | `/api/health/updateRecord` | Update patient record |
| POST | `/api/health/grantAccess` | Grant doctor access |
| POST | `/api/health/revokeAccess` | Revoke doctor access |
| GET | `/api/health/checkAccess/:patientID/:doctorID` | Check if doctor has access |
| GET | `/api/health/getHistory/:patientID` | Get record history |

---

## Example Calls

**Add Record:**
```javascript
fetch('https://xxxx.ngrok-free.app/api/health/addRecord', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    patientID: 'P001',
    name: 'John Doe',
    diagnosis: 'Diabetes',
    doctor: 'Dr. Ahmed',
    date: '2024-01-01'
  })
})
```

**Get Record:**
```javascript
fetch('https://xxxx.ngrok-free.app/api/health/getRecord/P001')
```

**Grant Access:**
```javascript
fetch('https://xxxx.ngrok-free.app/api/health/grantAccess', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ patientID: 'P001', doctorID: 'D001' })
})
```

**Check Access:**
```javascript
fetch('https://xxxx.ngrok-free.app/api/health/checkAccess/P001/D001')
// returns { hasAccess: true/false }
```

**Revoke Access:**
```javascript
fetch('https://xxxx.ngrok-free.app/api/health/revokeAccess', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ patientID: 'P001', doctorID: 'D001' })
})
```