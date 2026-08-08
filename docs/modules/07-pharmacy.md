# Module 07: Pharmacy POS & Stock Management

Handles drug master catalog, batch expiry tracking, prescription dispensing, and Pharmacy POS billing.

---

## 🗄️ MongoDB Collection Schema: `pharmacy_items`

```json
{
  "_id": "ObjectId",
  "itemCode": "String (required, unique, e.g. DRUG-1001)",
  "name": "String (required, e.g. Paracetamol 500mg)",
  "category": "Enum (TABLET, SYRUP, INJECTION, OINTMENT, EQUIPMENT)",
  "composition": "String (e.g. Paracetamol)",
  "unitPrice": "Number (required)",
  "mrp": "Number (required)",
  "gstPercentage": "Number (default: 12)",
  "currentStock": "Number (default: 0)",
  "reorderLevel": "Number (default: 50)",
  "batches": [
    {
      "batchNumber": "String (required)",
      "expiryDate": "Date (required)",
      "quantity": "Number (required)",
      "purchasePrice": "Number"
    }
  ],
  "isActive": "Boolean (default: true)",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

---

## 🔌 API Endpoints

### 1. Create Pharmacy POS Invoice
- **URL**: `POST /api/v1/pharmacy/pos/invoices`
- **Auth Required**: Yes (`Authorization: Bearer <accessToken>`)
- **Allowed Roles**: `PHARMACIST`, `PHARMA_MANAGER`, `ADMIN`, `SUPER_ADMIN`
- **Request Payload**:
```json
{
  "patientId": "66b3d111a23e4d0012a9e200",
  "prescriptionId": "66b3e200a23e4d0012a9e333",
  "items": [
    {
      "pharmacyItemId": "66b3f111a23e4d0012a9e444",
      "batchNumber": "B2026-09",
      "quantity": 10,
      "unitPrice": 5.50
    }
  ],
  "paymentMode": "CASH",
  "discountAmount": 5.00
}
```

- **Response Payload (201 Created)**:
```json
{
  "success": true,
  "statusCode": 201,
  "message": "Pharmacy POS invoice generated & stock deducted",
  "data": {
    "_id": "66b3f999a23e4d0012a9e888",
    "invoiceNumber": "PH-INV-2026-0089",
    "subTotal": 55.00,
    "discountAmount": 5.00,
    "taxAmount": 6.00,
    "grandTotal": 56.00,
    "paymentStatus": "PAID",
    "createdAt": "2026-08-07T22:58:00.000Z"
  }
}
```
