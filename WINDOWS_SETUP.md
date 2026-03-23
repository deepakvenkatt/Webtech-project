# Windows Setup Guide - MongoDB Integration

## 🪟 Quick Setup for Windows Users

---

## Step 1: Install MongoDB Community Edition

### Option A: Manual Download
1. Visit: https://www.mongodb.com/try/download/community
2. Select:
   - Platform: **Windows**
   - Package: **Windows 64-bit (12.0)**
   - Format: **.msi**
3. Download the installer
4. Run the installer and follow the wizard
5. Installation path: `C:\Program Files\MongoDB\Server\7.0` (default)

### Option B: Using Chocolatey
```powershell
# Install Chocolatey first if you don't have it
choco install mongodb-community
```

### Verify Installation
```powershell
mongod --version
mongosh --version
```

---

## Step 2: Start MongoDB Service

### Automatic (Recommended)
MongoDB should start automatically as a Windows Service after installation.

**Verify it's running:**
```powershell
Get-Service MongoDB | Select-Object Status
```

Should show: `Status: Running`

### Manual Start
If it's not running, start it manually:
```powershell
net start MongoDB
```

### To Stop MongoDB
```powershell
net stop MongoDB
```

---

## Step 3: Verify MongoDB Connection

### Test Local Connection
```powershell
mongosh
```

If successful, you'll see:
```
[mongosh] connecting to: mongodb://127.0.0.1:27017/?directConnection=true
[mongosh] connection successful
Enterprise> 
```

**Exit:** Type `exit` and press Enter

---

## Step 4: Install MongoDB Compass (Optional but Recommended)

### Download
https://www.mongodb.com/products/tools/compass

### Install
1. Run the installer
2. Follow setup wizard
3. Launch MongoDB Compass

### Connect
1. Open MongoDB Compass
2. Connection string: `mongodb://localhost:27017`
3. Click "Connect"
4. Browse your databases

---

## Step 5: Configure Your App

### Update `.env.local`
Already done, but verify it contains:
```env
MONGODB_URI=mongodb://localhost:27017/quickbite
MONGODB_PORT=5000
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
VITE_API_URL=http://localhost:5000
```

---

## Step 6: Run Your App

### Terminal Setup
Open PowerShell or Command Prompt and navigate to your project:
```powershell
cd d:\projects\quickbite-food-delivery
```

### Install Dependencies (if not done)
```powershell
npm install
```

### Start Both Frontend and Backend
```powershell
npm run dev:all
```

**You'll see:**
```
> react-example@0.0.0 dev:all
> concurrently "npm run server" "npm run dev"

[0] 
[0] > react-example@0.0.0 server
[0] > tsx server/index.ts
[1] 
[1] > react-example@0.0.0 dev
[1] > vite --port=3000 --host=0.0.0.0
```

### Just Frontend
```powershell
npm run dev
```

### Just Backend
```powershell
npm run server
```

---

## Step 7: Test Your Setup

### 1. Access Frontend
- Open browser to: **http://localhost:3000**
- You should see QuickBite app

### 2. Test Registration
1. Click the auth button
2. Click "Sign Up"
3. Fill the form:
   - Full Name: John Doe
   - Email: john@example.com
   - Password: password123
4. Click "Sign Up" button
5. Should see "User registered successfully"

### 3. Verify in MongoDB Compass
1. Open MongoDB Compass
2. Connect to `mongodb://localhost:27017`
3. Look for `quickbite` database (new!)
4. Look for `users` collection
5. See your new user document

### 4. Test Login
1. Click auth button again
2. Switch to "Sign In"
3. Enter:
   - Email: john@example.com
   - Password: password123
4. Click "Sign In"
5. Should see "Login successful"

---

## 📊 Expected Output

### Backend Console
```powershell
🚀 Server is running on http://localhost:5000
✅ MongoDB connected successfully
📦 Database: mongodb://localhost:27017/quickbite
```

### Frontend Console
```
VITE v6.4.1  ready in 3951 ms

  ➜  Local:   http://localhost:3000/
  ➜  Network: http://192.168.56.1:3000/
```

---

## 🛠️ Helpful Windows Commands

### Check If MongoDB is Running
```powershell
Get-Service MongoDB
```

### Start MongoDB
```powershell
net start MongoDB
```

### Stop MongoDB
```powershell
net stop MongoDB
```

### Check Open Ports
```powershell
netstat -ano | findstr :5000
netstat -ano | findstr :3000
netstat -ano | findstr :27017
```

### Kill Process Using Port 5000
```powershell
Get-Process -Id (Get-NetTCPConnection -LocalPort 5000).OwningProcess | Stop-Process
```

---

## 📁 File Locations

### MongoDB Installation
- Default: `C:\Program Files\MongoDB\Server\7.0`
- Data: `C:\Program Files\MongoDB\Server\7.0\data`
- Logs: `C:\Program Files\MongoDB\Server\7.0\log`

### Node Modules
- `d:\projects\quickbite-food-delivery\node_modules`

### Your Project
- `d:\projects\quickbite-food-delivery\`

---

## 🔧 Troubleshooting

### MongoDB Won't Start
```powershell
# Restart the service
net stop MongoDB
net start MongoDB

# Check status
Get-Service MongoDB
```

### Port Already in Use
```powershell
# Find process using port 5000
netstat -ano | findstr :5000

# Kill with PID (e.g., PID 1234)
taskkill /PID 1234 /F
```

### Cannot Connect to Database
1. Ensure MongoDB is running: `Get-Service MongoDB`
2. Check connection string in `.env.local`
3. Verify port 27017 is open: `netstat -ano | findstr :27017`

### CORS Error
- Ensure backend is running on port 5000
- Check `VITE_API_URL` in `.env.local`

### "module not found" errors
```powershell
# Reinstall all packages
npm install
```

### TypeScript errors
```powershell
# Run type check
npm run lint

# Should show 0 errors
```

---

## 🎯 Complete Checklist

- [ ] MongoDB installed (`mongod --version`)
- [ ] MongoDB service running (`Get-Service MongoDB`)
- [ ] Project location: `d:\projects\quickbite-food-delivery`
- [ ] Dependencies installed (`npm install`)
- [ ] `.env.local` file exists and configured
- [ ] No errors on `npm run lint`
- [ ] App starts with `npm run dev:all`
- [ ] Frontend works on `http://localhost:3000`
- [ ] Backend works on `http://localhost:5000`
- [ ] Registration works
- [ ] Data appears in MongoDB Compass

---

## 🚀 Windows-Specific Tips

1. **Use PowerShell, not Command Prompt** (better npm support)

2. **Firewall Issues?**
   - Windows might block MongoDB or Node
   - Allow through firewall if prompted

3. **Slow First Start?**
   - First run takes longer
   - Subsequent runs are faster

4. **Multiple Terminals?**
   - Use Windows Terminal or separate cmd windows
   - `npm run dev:all` handles this automatically

5. **Environment Variables**
   - Stored in `.env.local` (no system env vars needed)
   - Changes require app restart

---

## 📝 Windows Terminal Setup (Optional)

For better experience, use Windows Terminal:

1. Install from Microsoft Store
2. Open it and create profiles for:
   - **Backend**: `npm run server`
   - **Frontend**: `npm run dev`
   
Then run both simultaneously in split windows.

---

## ✅ Success Indicators

You'll know it's working when:

1. ✅ `npm run dev:all` shows both services starting
2. ✅ http://localhost:3000 opens without errors
3. ✅ Auth modal opens when clicking auth button
4. ✅ Registration form accepts input
5. ✅ "Sign Up" submits successfully
6. ✅ MongoDB Compass shows new user
7. ✅ Login with same credentials works
8. ✅ Backend console shows no errors

---

## 📚 More Help

- **MONGODB_SETUP.md** - Detailed setup
- **QUICK_START.md** - Fast reference
- **MONGODB_COMPASS_GUIDE.md** - Using GUI tool
- **INTEGRATION_SUMMARY.md** - Technical overview

---

## 🎉 You're All Set!

Run this and you're done:
```powershell
cd d:\projects\quickbite-food-delivery
npm run dev:all
```

Then visit: **http://localhost:3000**

**Enjoy your MongoDB-powered app!** 🚀
