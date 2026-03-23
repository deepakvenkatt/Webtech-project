# Quick Start Guide - MongoDB Integration

## 🚀 Fast Setup (5 minutes)

### Step 1: Install MongoDB Locally (Windows)
```powershell
# Download from: https://www.mongodb.com/try/download/community
# Or install with Chocolatey:
choco install mongodb-community

# Verify installation:
mongod --version
```

### Step 2: Update Environment Variables
Your `.env.local` is already configured for local MongoDB:
```env
MONGODB_URI=mongodb://localhost:27017/quickbite
MONGODB_PORT=5000
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
VITE_API_URL=http://localhost:5000
```

### Step 3: Start MongoDB Service
```powershell
# Windows
net start MongoDB

# Mac
brew services start mongodb-community

# Linux
sudo systemctl start mongodb
```

### Step 4: Start Both Frontend and Backend
```bash
npm run dev:all
```

### Step 5: Access the App
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000

### Step 6: Test Authentication
1. Click "Sign Up" in navbar or auth modal
2. Create a new account
3. Once registered, you'll see a success message
4. Check MongoDB Compass to see your user data

---

## 📊 View Data in MongoDB Compass

1. **Download**: https://www.mongodb.com/products/tools/compass
2. **Connect URI**: `mongodb://localhost:27017`
3. **Navigate to**: `quickbite` → `users` collection
4. **See your registered users!**

---

## 🔧 Possible Commands

### Start Only Backend
```bash
npm run server
```

### Start Only Frontend  
```bash
npm run dev
```

### Run Type Checking
```bash
npm run lint
```

### Build for Production
```bash
npm run build
```

---

## ✅ Features Ready to Use

- ✅ User Registration
- ✅ User Login
- ✅ Password Hashing
- ✅ JWT Authentication
- ✅ MongoDB Storage
- ✅ Form Validation
- ✅ Error Handling

---

## 🎯 What Happens When You Register/Login

1. **Registration**:
   - User submits form (fullName, email, password)
   - Backend validates data
   - Password is hashed with bcryptjs
   - User saved to MongoDB `users` collection
   - JWT token returned
   - Token stored in localStorage
   - Success message shown

2. **Login**:
   - User submits form (email, password)
   - Backend finds user by email
   - Password compared with hashed version
   - JWT token generated and returned
   - Frontend stores token
   - Success message shown

3. **In MongoDB**:
   - User document stored with:
     - fullName
     - email (unique)
     - password (hashed)
     - phone (optional)
     - address (optional)
     - createdAt timestamp
     - updatedAt timestamp

---

## ⚠️ Troubleshooting

| Issue | Solution |
|-------|----------|
| MongoDB won't start | Run `net start MongoDB` (Windows) or check installation |
| Backend shows connection error | Ensure MongoDB service is running |
| Cannot register user | Check if email already exists, all fields filled |
| Login fails | Check email/password are correct |
| API returns 5000 error | Check MongoDB connection in .env.local |

---

## 📚 Full Documentation

See `MONGODB_SETUP.md` for detailed setup instructions.

---

**You're All Set!** 🎉 Start your app with `npm run dev:all`
