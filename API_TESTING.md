# API Testing Guide

## Base URL
```
http://localhost:5000/api
```

## Authentication Endpoints

### 1. Register User (Patient)
**POST** `/auth/register`

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "patient",
  "phone": "1234567890",
  "address": "123 Main St, City"
}
```

**Response:**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "_id": "...",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "patient",
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

### 2. Register Doctor
**POST** `/auth/register`

**Request Body:**
```json
{
  "name": "Dr. Smith",
  "email": "smith@hospital.com",
  "password": "password123",
  "role": "doctor",
  "phone": "9876543210",
  "specialization": "Cardiologist",
  "experience": 10,
  "address": "Hospital Address"
}
```

### 3. Login
**POST** `/auth/login`

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "_id": "...",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "patient",
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

### 4. Get All Doctors
**GET** `/auth/doctors`

**Headers:** None required (Public route)

**Response:**
```json
{
  "success": true,
  "count": 2,
  "data": [
    {
      "_id": "...",
      "name": "Dr. Smith",
      "email": "smith@hospital.com",
      "specialization": "Cardiologist",
      "experience": 10,
      "phone": "9876543210"
    }
  ]
}
```

### 5. Get Current User
**GET** `/auth/me`

**Headers:**
```
Authorization: Bearer YOUR_JWT_TOKEN
```

## Appointment Endpoints

### 1. Book Appointment
**POST** `/appointments`

**Headers:**
```
Authorization: Bearer YOUR_JWT_TOKEN
```

**Request Body:**
```json
{
  "doctorId": "doctor_id_here",
  "date": "2024-02-15",
  "time": "10:00",
  "reason": "Regular checkup",
  "notes": "First visit"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Appointment booked successfully",
  "data": {
    "_id": "...",
    "patient": {
      "name": "John Doe",
      "email": "john@example.com"
    },
    "doctor": {
      "name": "Dr. Smith",
      "specialization": "Cardiologist"
    },
    "date": "2024-02-15T00:00:00.000Z",
    "time": "10:00",
    "status": "pending",
    "reason": "Regular checkup"
  }
}
```

### 2. Get My Appointments
**GET** `/appointments`

**Headers:**
```
Authorization: Bearer YOUR_JWT_TOKEN
```

**Response:**
```json
{
  "success": true,
  "count": 2,
  "data": [
    {
      "_id": "...",
      "patient": {...},
      "doctor": {...},
      "date": "2024-02-15T00:00:00.000Z",
      "time": "10:00",
      "status": "pending",
      "reason": "Regular checkup"
    }
  ]
}
```

### 3. Cancel Appointment
**PUT** `/appointments/:id/cancel`

**Headers:**
```
Authorization: Bearer YOUR_JWT_TOKEN
```

**Response:**
```json
{
  "success": true,
  "message": "Appointment cancelled successfully",
  "data": {
    "_id": "...",
    "status": "cancelled"
  }
}
```

### 4. Update Appointment Status (Doctor Only)
**PUT** `/appointments/:id/status`

**Headers:**
```
Authorization: Bearer DOCTOR_JWT_TOKEN
```

**Request Body:**
```json
{
  "status": "confirmed"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Appointment status updated successfully",
  "data": {
    "_id": "...",
    "status": "confirmed"
  }
}
```

## Status Codes

- **200**: Success
- **201**: Created
- **400**: Bad Request
- **401**: Unauthorized
- **403**: Forbidden
- **404**: Not Found
- **500**: Server Error

## Testing with cURL

### Register Patient
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test Patient",
    "email": "patient@test.com",
    "password": "test123",
    "role": "patient",
    "phone": "1234567890"
  }'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "patient@test.com",
    "password": "test123"
  }'
```

### Get Doctors
```bash
curl -X GET http://localhost:5000/api/auth/doctors
```

### Book Appointment (replace TOKEN)
```bash
curl -X POST http://localhost:5000/api/appointments \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "doctorId": "DOCTOR_ID",
    "date": "2024-02-20",
    "time": "14:00",
    "reason": "Consultation"
  }'
```

## Testing with Postman

1. Import the collection (create new collection)
2. Set base URL variable: `http://localhost:5000/api`
3. After login, save the token
4. Add token to Authorization header for protected routes
5. Test all endpoints

## Error Responses

### Invalid Credentials
```json
{
  "success": false,
  "message": "Invalid credentials"
}
```

### Unauthorized
```json
{
  "success": false,
  "message": "Not authorized to access this route"
}
```

### Validation Error
```json
{
  "success": false,
  "message": "Please provide all required fields"
}
```
