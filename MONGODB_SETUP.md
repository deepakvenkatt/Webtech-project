# MongoDB Setup Guide for QuickBite Food Delivery App

## Prerequisites
- Node.js and npm installed
- MongoDB installed locally or MongoDB Atlas account

---

## Option 1: Local MongoDB Installation

### Windows Installation

1. **Download MongoDB Community Edition**
   - Visit: https://www.mongodb.com/try/download/community
   - Select "Windows" platform
   - Download the MSI installer

2. **Install MongoDB**
   - Run the installer and follow the setup wizard
   - Choose "Install MongoDB as a Service" (recommended)
   - Default installation path: `C:\Program Files\MongoDB\Server\7.0`

3. **Verify Installation**
   - Open PowerShell and run:
     ```
     mongod --version
     ```
   - You should see version information

4. **Start MongoDB Service**
   - MongoDB should start automatically as a service
   - Check if it's running:
     ```
     Get-Service MongoDB
     ```
   - If needed, start it manually:
     ```
     net start MongoDB
     ```

### Mac Installation

1. **Using Homebrew**
   ```bash
   brew tap mongodb/brew
   brew install mongodb-community
   ```

2. **Start MongoDB**
   ```bash
   brew services start mongodb-community
   ```

### Linux Installation

```bash
sudo apt-get update
sudo apt-get install mongodb
sudo systemctl start mongodb
```

---

## Option 2: MongoDB Atlas (Cloud)

### Setup MongoDB Atlas Account

1. **Create Account**
   - Visit: https://www.mongodb.com/cloud/atlas
   - Click "Register" and create a free account

2. **Create a Cluster**
   - After login, click "Create" to create a new project
   - Select "Edit project name" (optional)
   - Click "Create deployment" 
   - Choose "Free" tier (M0)
   - Select region close to you
   - Click "Create"

3. **Set Up Connection**
   - Wait for cluster to be created (5-10 minutes)
   - Click "Connect" button
   - Create a database user:
     - Username: `quickbite_user`
     - Password: Generate or set your own (save it!)
     - Click "Create User"
   
4. **Get Connection String**
   - Click "Drivers" option
   - Select "Node.js" as driver
   - Copy the connection string
   - Replace `<password>` with your password
   - Replace `myFirstDatabase` with `quickbite`

5. **Add IP Whitelist**
   - Go to "Network Access" tab
   - Click "Add IP Address"
   - For development, click "Allow Access from Anywhere" (not recommended for production)
   - Or add your IP address

---

## Configuration in Your App

### 1. Update `.env.local`

For **Local MongoDB**:
```env
MONGODB_URI=mongodb://localhost:27017/quickbite
MONGODB_PORT=5000
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
VITE_API_URL=http://localhost:5000
```

For **MongoDB Atlas**:
```env
MONGODB_URI=mongodb+srv://quickbite_user:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/quickbite?retryWrites=true&w=majority
MONGODB_PORT=5000
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
VITE_API_URL=http://localhost:5000
```

### 2. MongoDB Connection String Format

**Local MongoDB:**
```
mongodb://localhost:27017/quickbite
```

**MongoDB Atlas:**
```
mongodb+srv://<username>:<password>@<cluster>.mongodb.net/quickbite
```

---

## Running the Application

### 1. Install Dependencies (if not already done)
```bash
npm install
```

### 2. Start Both Frontend and Backend
```bash
npm run dev:all
```

This will start:
- **Frontend**: http://localhost:3000
- **Backend**: http://localhost:5000

### 3. Or Start Separately

**Start Backend Only:**
```bash
npm run server
```

**Start Frontend Only (in another terminal):**
```bash
npm run dev
```

---

## MongoDB Compass Connection

### What is MongoDB Compass?
MongoDB Compass is a GUI tool to view, manage, and monitor your MongoDB databases.

### Download
- Visit: https://www.mongodb.com/products/tools/compass
- Download for your OS

### Connect to Local MongoDB
1. Open MongoDB Compass
2. Connection URI will be: `mongodb://localhost:27017`
3. Click "Connect"
4. You should see your `quickbite` database and collections

### Connect to MongoDB Atlas
1. Open MongoDB Compass
2. Click "New Connection"
3. Paste your MongoDB Atlas connection string
4. Click "Connect"

### Viewing Your Data
- Navigate to `quickbite` → `users` collection
- You'll see all registered and logged-in users
- Each user record contains:
  - `fullName`: User's full name
  - `email`: User's email
  - `password`: Hashed password (never plain text)
  - `phone`: User's phone (if provided)
  - `address`: User's address (if provided)
  - `createdAt`: Account creation timestamp
  - `updatedAt`: Last update timestamp

---

## API Endpoints

### Register User
- **Route**: `POST /api/auth/register`
- **Body**:
  ```json
  {
    "fullName": "John Doe",
    "email": "john@example.com",
    "password": "securepassword"
  }
  ```
- **Response**:
  ```json
  {
    "success": true,
    "token": "jwt_token_here",
    "user": {
      "id": "mongodb_id",
      "fullName": "John Doe",
      "email": "john@example.com"
    },
    "message": "User registered successfully"
  }
  ```

### Login User
- **Route**: `POST /api/auth/login`
- **Body**:
  ```json
  {
    "email": "john@example.com",
    "password": "securepassword"
  }
  ```
- **Response**: Same as register (returns token)

### Get Current User
- **Route**: `GET /api/auth/me`
- **Headers**:
  ```
  Authorization: Bearer jwt_token_here
  ```
- **Response**:
  ```json
  {
    "success": true,
    "user": {
      "_id": "mongodb_id",
      "fullName": "John Doe",
      "email": "john@example.com",
      "phone": "",
      "address": "",
      "createdAt": "2026-03-21T10:30:00.000Z"
    }
  }
  ```

---

## Testing the Integration

### Test Register
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "fullName": "Test User",
    "email": "test@example.com",
    "password": "password123"
  }'
```

### Test Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'
```

---

## Features Included

✅ User Registration with validation
✅ User Login with authentication
✅ Password hashing with bcryptjs
✅ JWT token-based authentication
✅ MongoDB database integration
✅ Error handling and validation
✅ Frontend form integration
✅ Loading states and messages
✅ Token storage in localStorage

---

## Troubleshooting

### MongoDB Connection Error
**Error**: `Failed to connect to mongodb://localhost:27017`
- **Solution**: Ensure MongoDB service is running:
  ```bash
  net start MongoDB  # Windows
  brew services start mongodb-community  # Mac
  sudo systemctl start mongodb  # Linux
  ```

### MongoDB Atlas Connection Timeout
**Error**: `connect ETIMEDOUT`
- **Solution**: 
  - Add your IP to network access in MongoDB Atlas
  - Or allow access from anywhere (for development only)
  - Check MONGODB_URI in .env.local

### Frontend API Connection Error
**Error**: `Could not connect to localhost:5000`
- **Solution**: Ensure backend server is running:
  ```bash
  npm run server
  ```

### CORS Error
**Error**: `Cross-Origin Request Blocked`
- **Solution**: Ensure both frontend and backend are running and CORS is enabled in server

### Invalid JWT Token
**Error**: `Invalid token`
- **Solution**: Token may have expired. User needs to login again.

---

## Security Notes

🔐 **For Production:**
- Change `JWT_SECRET` to a strong, random string
- Use environment-specific configuration
- Never commit `.env.local` to version control
- Use MongoDB Atlas with strong credentials
- Enable 2FA on MongoDB Atlas account
- Restrict Network Access in MongoDB Atlas
- Use HTTPS for all connections
- Store tokens securely (HttpOnly cookies recommended)

---

## Next Steps

1. Register/Login through the app's Auth Modal
2. Check MongoDB Compass to see stored user data
3. Add more features like profile updates, password reset, etc.
4. Extend with order management and restaurant menus in database

---

## Support Resources

- MongoDB Documentation: https://docs.mongodb.com/
- MongoDB Compass: https://www.mongodb.com/products/tools/compass
- Mongoose Documentation: https://mongoosejs.com/
- JWT Guide: https://jwt.io/introduction
