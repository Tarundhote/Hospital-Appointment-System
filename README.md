# Hospital Appointment System

A full-stack web application for managing hospital appointments built with React, Express, Node.js, and MongoDB.

## Features

### User Management
- **Patient Registration**: Patients can register with their personal details
- **Doctor Registration**: Doctors can register with specialization and experience
- **Authentication**: Secure login system with JWT tokens
- **Role-Based Access**: Different views for patients and doctors

### Appointment Management
- **Book Appointments**: Patients can book appointments with available doctors
- **View Appointments**: Both patients and doctors can view their appointments
- **Cancel Appointments**: Users can cancel their appointments
- **Update Status**: Doctors can update appointment status (confirmed/completed)
- **Real-time Updates**: Automatic refresh of appointment data

## Technology Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **bcryptjs** - Password hashing

### Frontend
- **React 18** - UI library
- **React Router** - Navigation
- **Axios** - HTTP client
- **Lucide React** - Icons
- **Vite** - Build tool

## Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (v16 or higher)
- MongoDB (v4.4 or higher)
- npm or yarn package manager

## Installation & Setup

### 1. Clone the Repository
```bash
git clone <repository-url>
cd hospital-appointment-system
```

### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file with the following content:
PORT=5000
MONGODB_URI=mongodb://localhost:27017/hospital_appointment_system
JWT_SECRET=your_jwt_secret_key_change_this_in_production
NODE_ENV=development

# Start MongoDB service (if not running)
# On Linux/Mac:
sudo service mongod start
# On Windows:
net start MongoDB

# Start the backend server
npm start

# For development with auto-restart:
npm run dev
```

The backend server will run on http://localhost:5000

### 3. Frontend Setup

```bash
# Open a new terminal and navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start the development server
npm run dev
```

The frontend will run on http://localhost:5173

## Project Structure

```
hospital-appointment-system/
│
├── backend/
│   ├── config/
│   │   └── db.js                 # Database configuration
│   │
│   ├── controllers/
│   │   ├── authController.js     # Authentication logic
│   │   └── appointmentController.js  # Appointment CRUD operations
│   │
│   ├── models/
│   │   ├── User.js              # User schema (Patient/Doctor)
│   │   └── Appointment.js       # Appointment schema
│   │
│   ├── routes/
│   │   ├── authRoutes.js        # Authentication routes
│   │   └── appointmentRoutes.js # Appointment routes
│   │
│   ├── middleware/
│   │   └── authMiddleware.js    # JWT verification middleware
│   │
│   ├── server.js                # Entry point
│   ├── .env                     # Environment variables
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── api/
    │   │   └── axios.js         # API configuration
    │   │
    │   ├── pages/
    │   │   ├── Register.js      # Registration page
    │   │   ├── Login.js         # Login page
    │   │   └── Appointments.js  # Appointments dashboard
    │   │
    │   ├── App.js               # Main component with routing
    │   ├── App.css              # App styles
    │   ├── main.jsx             # Entry point
    │   └── index.css            # Global styles
    │
    ├── index.html
    ├── vite.config.js
    └── package.json
```

## API Endpoints

### Authentication Routes
- `POST /api/auth/register` - Register new user (patient/doctor)
- `POST /api/auth/login` - Login user
- `GET /api/auth/doctors` - Get all doctors (public)
- `GET /api/auth/patients` - Get all patients (private)
- `GET /api/auth/me` - Get current user (private)

### Appointment Routes
- `POST /api/appointments` - Book appointment (patient only)
- `GET /api/appointments` - Get user's appointments
- `GET /api/appointments/all` - Get all appointments
- `GET /api/appointments/:id` - Get single appointment
- `PUT /api/appointments/:id/cancel` - Cancel appointment
- `PUT /api/appointments/:id/status` - Update status (doctor only)

## Usage Guide

### For Patients:
1. Register as a patient with your personal details
2. Login with your credentials
3. View available doctors and their specializations
4. Book an appointment by selecting a doctor, date, time, and reason
5. View your appointments in the dashboard
6. Cancel appointments if needed

### For Doctors:
1. Register as a doctor with specialization and experience
2. Login with your credentials
3. View all appointments scheduled with you
4. Confirm or complete appointments
5. Cancel appointments if necessary

## Features Breakdown

### Security Features
- Password hashing with bcrypt
- JWT token-based authentication
- Protected routes with middleware
- Role-based access control

### User Experience
- Responsive design for all devices
- Beautiful gradient UI with modern aesthetics
- Real-time form validation
- Loading states and error handling
- Success/error notifications
- Intuitive navigation

### Data Management
- MongoDB for flexible data storage
- Mongoose for data modeling
- Proper indexing for performance
- Data validation at schema level

## Environment Variables

Create a `.env` file in the backend directory:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/hospital_appointment_system
JWT_SECRET=your_secure_secret_key
NODE_ENV=development
```

## Building for Production

### Backend
```bash
cd backend
npm start
```

### Frontend
```bash
cd frontend
npm run build
```

The built files will be in the `frontend/dist` directory.

## Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running: `sudo service mongod status`
- Check MongoDB URI in .env file
- Verify MongoDB port (default: 27017)

### Port Already in Use
- Backend: Change PORT in .env file
- Frontend: Change port in vite.config.js

### CORS Issues
- Verify frontend URL in backend server.js cors configuration
- Check if both servers are running

## Future Enhancements
- Email notifications for appointments
- SMS reminders
- Payment integration
- Medical records management
- Video consultation
- Admin dashboard
- Appointment history and analytics
- Doctor availability calendar
- Rating and review system

## Contributing
1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License
This project is licensed under the MIT License.

## Support
For issues or questions, please create an issue in the repository.

---

**Developed with ❤️ for better healthcare management**
