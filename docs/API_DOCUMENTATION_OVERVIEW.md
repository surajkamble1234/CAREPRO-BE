# 🏥 CAREPRO HMS Backend — API & Collection Master Specifications

Welcome to the **CAREPRO HMS API & Collection Documentation**. This directory contains comprehensive specs for Frontend Developers, Mobile App Engineers, and Backend Engineers.

---

## 🌐 Global API Standards

- **Base URL (Local)**: `http://localhost:5000/api/v1`
- **Base URL (QA / Staging)**: `https://qa.carehms.blocsys.com/api/v1`
- **Format**: JSON (`Content-Type: application/json`)
- **Authentication**: Bearer JWT (`Authorization: Bearer <access_token>`)

---

## 📄 Standard Response Envelope

All API endpoints return a predictable JSON payload:

### ✅ Success Response Structure (200 / 201)
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Operation completed successfully",
  "data": { ... },
  "meta": {
    "page": 1,
    "limit": 10,
    "total": 150,
    "totalPages": 15
  },
  "timestamp": "2026-08-07T22:59:00.000Z"
}
```

### ❌ Error Response Structure (400 / 401 / 403 / 404 / 500)
```json
{
  "success": false,
  "statusCode": 400,
  "message": "Validation Error / Resource Not Found",
  "errors": [
    {
      "field": "email",
      "message": "Invalid email format"
    }
  ],
  "timestamp": "2026-08-07T22:59:00.000Z"
}
```

---

## 📂 Module Specifications Directory Index

| Module Spec | Description | Primary Roles |
| :--- | :--- | :--- |
| **[01. Auth & RBAC](./modules/01-auth-rbac.md)** | Login, Signup, Token Refresh, 19 Roles Matrix | All Roles |
| **[02. Dashboard & Analytics](./modules/02-dashboard-analytics.md)** | Shadcn Dashboard 01 KPI metrics & charts | Super Admin, Admin, Doctor, Accountant |
| **[03. Patients & MRN](./modules/03-patients.md)** | Patient registration, UHID/MRN, Medical History | Receptionist, Doctor, Nurse |
| **[04. Appointments](./modules/04-appointments.md)** | Token booking, Doctor scheduling & status | Receptionist, Doctor |
| **[05. OPD Consultations](./modules/05-opd.md)** | Vitals, Chief Complaints, E-Prescriptions | Doctor, Nurse |
| **[06. IPD & Bed Management](./modules/06-ipd-beds.md)** | Ward/Bed allocations, Daily Progress, Discharge | Nursing Manager, Nurse, Doctor |
| **[07. Pharmacy POS & Stock](./modules/07-pharmacy.md)** | Point of Sale billing, Drug Master, Expiry | Pharmacist, Pharma Manager |
| **[08. Billing & Payments](./modules/08-billing-payments.md)** | Consolidated Invoicing, Ledger, Tally Sync | Billing Clerk, Accountant, Finance Manager |
