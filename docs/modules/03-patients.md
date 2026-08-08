# Module 03: Patients & MRN (Medical Record Number)

Manages patient registration, unique health identification (UHID/MRN), emergency contacts, and medical history.

---

## 🗄️ MongoDB Collection Schema: `patients`

```json
{
  "_id": "ObjectId",
  "uhid": "String (required, unique, e.g. PAT-2026-0001)",
  "firstName": "String (required)",
  "lastName": "String (required)",
  "gender": "Enum (MALE, FEMALE, OTHER)",
  "dob": "Date (required)",
  "bloodGroup": "Enum (A+, A-, B+, B-, AB+, AB-, O+, O-)",
  "phoneNumber": "String (required, indexed)",
  "email": "String (optional)",
  "address": {
    "street": "String",
    "city": "String",
    "state": "String",
    "pincode": "String"
  },
  "emergencyContact": {
    "name": "String",
    "relationship": "String",
    "phoneNumber": "String"
  },
  "allergies": ["String"],
  "medicalHistoryNotes": "String",
  "isActive": "Boolean (default: true)",
  "registeredBy": "ObjectId (ref: users)",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

---

## 🔌 API Endpoints

### 1. Register New Patient
- **URL**: `POST /api/v1/patients`
- **Auth Required**: Yes (`Authorization: Bearer <accessToken>`)
- **Allowed Roles**: `RECEPTIONIST`, `ADMIN`, `SUPER_ADMIN`, `NURSE`, `ER_STAFF`
- **Request Payload**:
```json
{
  "firstName": "Rahul",
  "lastName": "Sharma",
  "gender": "MALE",
  "dob": "1992-05-14",
  "bloodGroup": "O+",
  "phoneNumber": "9876543210",
  "email": "rahul.sharma@example.com",
  "address": {
    "street": "MG Road 12",
    "city": "Mumbai",
    "state": "Maharashtra",
    "pincode": "400001"
  },
  "allergies": ["Penicillin"]
}
```

- **Response Payload (201 Created)**:
```json
{
  "success": true,
  "statusCode": 201,
  "message": "Patient registered successfully",
  "data": {
    "_id": "66b3d111a23e4d0012a9e200",
    "uhid": "PAT-2026-0001",
    "firstName": "Rahul",
    "lastName": "Sharma",
    "gender": "MALE",
    "dob": "1992-05-14T00:00:00.000Z",
    "phoneNumber": "9876543210",
    "allergies": ["Penicillin"],
    "createdAt": "2026-08-07T22:50:00.000Z"
  }
}
```

---

### 2. Get All Patients (Paginated & Search)
- **URL**: `GET /api/v1/patients?page=1&limit=10&search=Rahul`
- **Auth Required**: Yes
- **Response Payload (200 OK)**:
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Patients list retrieved",
  "data": [
    {
      "_id": "66b3d111a23e4d0012a9e200",
      "uhid": "PAT-2026-0001",
      "firstName": "Rahul",
      "lastName": "Sharma",
      "gender": "MALE",
      "phoneNumber": "9876543210"
    }
  ],
  "meta": {
    "page": 1,
    "limit": 10,
    "total": 1,
    "totalPages": 1
  }
}
```
