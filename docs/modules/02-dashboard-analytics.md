# Module 02: Dashboard & Analytics (Shadcn Dashboard 01 Specification)

Powers the **Shadcn Dashboard 01** frontend layout with real-time KPI metrics, revenue charts, census statistics, and recent activity feeds.

---

## 🔌 API Endpoints

### 1. Get Dashboard Analytics & Overview
- **URL**: `GET /api/v1/dashboard/stats`
- **Auth Required**: Yes (`Authorization: Bearer <accessToken>`)
- **Query Params**:
  - `startDate` (optional, ISO String e.g. `2026-08-01`)
  - `endDate` (optional, ISO String e.g. `2026-08-31`)
  - `department` (optional, e.g. `OPD`, `IPD`, `Pharmacy`)

- **Response Payload (200 OK)**:
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Dashboard statistics retrieved successfully",
  "data": {
    "kpiCards": {
      "totalRevenue": {
        "title": "Total Revenue",
        "value": "₹4,52,318.90",
        "raw": 452318.9,
        "percentageChange": "+20.1%",
        "trend": "up",
        "subtitle": "from last month"
      },
      "activePatients": {
        "title": "Active Patients",
        "value": "+2,350",
        "raw": 2350,
        "percentageChange": "+180.1%",
        "trend": "up",
        "subtitle": "OPD + IPD active count"
      },
      "pharmacySales": {
        "title": "Pharmacy POS Sales",
        "value": "+12,234",
        "raw": 12234,
        "percentageChange": "+19%",
        "trend": "up",
        "subtitle": "dispensed items"
      },
      "activeStaffOnDuty": {
        "title": "Active Doctors & Staff",
        "value": "48",
        "raw": 48,
        "percentageChange": "+4",
        "trend": "up",
        "subtitle": "currently checked in"
      }
    },
    "revenueChart": [
      { "month": "Jan", "opd": 4000, "ipd": 2400, "pharmacy": 2400 },
      { "month": "Feb", "opd": 3000, "ipd": 1398, "pharmacy": 2210 },
      { "month": "Mar", "opd": 9800, "ipd": 2000, "pharmacy": 2290 },
      { "month": "Apr", "opd": 3908, "ipd": 2780, "pharmacy": 2000 },
      { "month": "May", "opd": 4800, "ipd": 1890, "pharmacy": 2181 },
      { "month": "Jun", "opd": 3800, "ipd": 2390, "pharmacy": 2500 }
    ],
    "recentSales": [
      {
        "id": "INV-2026-001",
        "patientName": "Olivia Martin",
        "email": "olivia.martin@email.com",
        "department": "Cardiology OPD",
        "amount": "+₹1,999.00",
        "status": "PAID",
        "timestamp": "2026-08-07T22:15:00.000Z"
      },
      {
        "id": "INV-2026-002",
        "patientName": "Jackson Lee",
        "email": "jackson.lee@email.com",
        "department": "Pharmacy POS",
        "amount": "+₹39.00",
        "status": "PAID",
        "timestamp": "2026-08-07T22:10:00.000Z"
      },
      {
        "id": "INV-2026-003",
        "patientName": "Isabella Nguyen",
        "email": "isabella.nguyen@email.com",
        "department": "IPD Ward 4B",
        "amount": "+₹299.00",
        "status": "PENDING",
        "timestamp": "2026-08-07T22:00:00.000Z"
      }
    ]
  }
}
```
