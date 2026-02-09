# Quick Setup Guide - Hospital Appointment System

## Step-by-Step Installation

### Prerequisites Check
```bash
# Check Node.js version (should be 16+)
node --version

# Check npm version
npm --version

# Check MongoDB (should be running)
mongosh --version
```

### Step 1: Install Backend Dependencies
```bash
cd backend
npm install
```

### Step 2: Configure Environment Variables
Create a `.env` file in the backend folder:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/hospital_appointment_system
JWT_SECRET=mySecretKey123!@#
NODE_ENV=development
```

### Step 3: Start MongoDB
```bash
# On Windows (run as administrator)
net start MongoDB

# On Linux/Mac
sudo service mongod start

# Or if using MongoDB Compass, just open it
```

### Step 4: Start Backend Server
```bash
# From backend directory
npm start

# You should see:
# MongoDB Connected: localhost
# Server running in development mode on port 5000
```

### Step 5: Install Frontend Dependencies
Open a NEW terminal window:
```bash
cd frontend
npm install
```

### Step 6: Start Frontend Development Server
```bash
# From frontend directory
npm run dev

# You should see:
# VITE ready in XXX ms
# Local: http://localhost:5173/
```

### Step 7: Access the Application
Open your browser and go to: **http://localhost:5173**

## Testing the Application

### Register a Doctor
1. Click "Create Account"
2. Select "Doctor"
3. Fill in details:
   - Name: Dr. John Smith
   - Email: john@hospital.com
   - Password: password123
   - Phone: 1234567890
   - Specialization: Cardiologist
   - Experience: 10
4. Click "Create Account"

### Register a Patient
1. Logout (if logged in)
2. Click "Create Account"
3. Select "Patient"
4. Fill in details:
   - Name: Jane Doe
   - Email: jane@email.com
   - Password: password123
   - Phone: 9876543210
5. Click "Create Account"

### Book an Appointment
1. Login as patient
2. Click "Book New Appointment"
3. Select a doctor
4. Choose date and time
5. Enter reason for visit
6. Click "Book Appointment"

### Manage Appointments (Doctor)
1. Login as doctor
2. View appointments from patients
3. Confirm or complete appointments
4. Cancel if needed

## Common Issues & Solutions

### Issue: MongoDB connection failed
**Solution:**
- Ensure MongoDB is running
- Check MONGODB_URI in .env file
- Try: `mongosh` to test connection

### Issue: Port 5000 already in use
**Solution:**
- Change PORT in backend/.env to 5001 or other available port
- Restart backend server

### Issue: Cannot find module errors
**Solution:**
```bash
# Delete node_modules and reinstall
rm -rf node_modules
npm install
```

### Issue: CORS errors
**Solution:**
- Check that backend is running on port 5000
- Check that frontend is running on port 5173
- Restart both servers

## Default Test Accounts

After setup, create these accounts for testing:

**Doctor Account:**
- Email: doctor@test.com
- Password: test123

**Patient Account:**
- Email: patient@test.com
- Password: test123

## Project URLs
- Frontend: http://localhost:5173
- Backend API: http://localhost:5000
- API Documentation: http://localhost:5000/api

## Next Steps
1. ✅ Setup complete
2. ✅ Test registration
3. ✅ Test login
4. ✅ Book appointment
5. ✅ Manage appointments
6. 📸 Take screenshots
7. 🎥 Record demo video
8. 📦 Create zip file (exclude node_modules)

## Creating Submission Package

```bash
# From project root
cd ..

# Create zip (excluding node_modules)
zip -r hospital-appointment-system.zip hospital-appointment-system -x "*/node_modules/*" "*/dist/*" "*/.git/*"
```

Your submission should include:
- ✅ All source code
- ✅ README.md
- ✅ Setup guide
- ✅ Screenshots
- ✅ Video demonstration
- ❌ node_modules (excluded)

## Support
If you encounter any issues:
1. Check this guide
2. Review error messages in terminal
3. Check browser console for frontend errors
4. Verify all dependencies are installed
