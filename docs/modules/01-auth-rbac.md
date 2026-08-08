# Module 01: Auth & RBAC (Role-Based Access Control)

Handles user authentication, JWT session management, role enforcement, and user profiles.

---

## 🗄️ MongoDB Collection Schema: `users`

```json
{
  "_id": "ObjectId",
  "name": "String (required)",
  "email": "String (required, unique, indexed)",
  "password": "String (bcrypt hashed, min length 6)",
  "role": "Enum (SUPER_ADMIN, ADMIN, ER_STAFF, HR, CENTRAL_STORE_ADMIN, DOCTOR, FINANCE_MANAGER, NURSING_MANAGER, OT_MANAGER, PHARMA_MANAGER, WARD_SUPERVISOR, ACCOUNTANT, BILLING_CLERK, LAB_TECHNICIAN, NURSE, PHARMACIST, RECEPTIONIST, SUB_STORE_ADMIN, WARD_BOY)",
  "department": "String",
  "employeeId": "String (unique)",
  "phoneNumber": "String",
  "isActive": "Boolean (default: true)",
  "refreshToken": "String (optional)",
  "lastLoginAt": "Date",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

---

## 🔌 API Endpoints

### 1. Staff Login
- **URL**: `POST /api/v1/auth/login`
- **Auth Required**: No (Public)
- **Request Payload**:
```json
{
  "email": "doctor@maxzom.in",
  "password": "maxzom@2026"
}
```
- **Response Payload (200 OK)**:
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Login successful",
  "data": {
    "user": {
      "_id": "66b3c9f1a23e4d0012a9e101",
      "name": "Doctor Demo",
      "email": "doctor@maxzom.in",
      "role": "DOCTOR",
      "department": "Doctor",
      "employeeId": "MX-DOCT-001",
      "isActive": true,
      "createdAt": "2026-08-07T22:30:00.000Z"
    },
    "tokens": {
      "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6...",
      "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6..."
    }
  }
}
```

---

### 2. Seed All 19 Demo Accounts
- **URL**: `POST /api/v1/auth/seed-demo`
- **Auth Required**: No (Dev Utility)
- **Response Payload (200 OK)**:
```json
{
  "success": true,
  "statusCode": 200,
  "message": "HMS 19 Role Demo accounts seeded successfully",
  "data": [
    { "email": "superadmin@maxzom.in", "role": "SUPER_ADMIN", "defaultPassword": "maxzom@2026" },
    { "email": "admin@maxzom.in", "role": "ADMIN", "defaultPassword": "maxzom@2026" },
    { "email": "doctor@maxzom.in", "role": "DOCTOR", "defaultPassword": "maxzom@2026" }
  ]
}
```

---

### 3. Get Current User Profile
- **URL**: `GET /api/v1/auth/me`
- **Auth Required**: Yes (`Authorization: Bearer <accessToken>`)
- **Response Payload (200 OK)**:
```json
{
  "success": true,
  "statusCode": 200,
  "message": "User profile retrieved successfully",
  "data": {
    "_id": "66b3c9f1a23e4d0012a9e101",
    "name": "Doctor Demo",
    "email": "doctor@maxzom.in",
    "role": "DOCTOR",
    "department": "Cardiology",
    "employeeId": "MX-DOCT-001",
    "isActive": true
  }
}
```

---

### 4. Refresh Token
- **URL**: `POST /api/v1/auth/refresh-token`
- **Auth Required**: No
- **Request Payload**:
```json
{
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6..."
}
```
- **Response Payload (200 OK)**:
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Token refreshed successfully",
  "data": {
    "accessToken": "eyJhbGciOiJIUzI1Ni...",
    "refreshToken": "eyJhbGciOiJIUzI1Ni..."
  }
}
```
