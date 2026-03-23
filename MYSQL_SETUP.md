# MySQL Setup Guide for QuickBite

## Prerequisites
1. **Install MySQL Server** (if not already installed):
   - Download from: https://dev.mysql.com/downloads/mysql/
   - Or use XAMPP/WAMP which includes MySQL

2. **Install MySQL Workbench** (optional but recommended):
   - Download from: https://dev.mysql.com/downloads/workbench/

## Step 1: Start MySQL Service
```bash
# Windows (if installed as service)
net start mysql

# Or start MySQL from XAMPP control panel
```

## Step 2: Configure Database
Open MySQL command line or MySQL Workbench and run:

```sql
-- Create database
CREATE DATABASE IF NOT EXISTS quickbite;

-- Create user (optional - if you want a dedicated user)
-- CREATE USER 'quickbite_user'@'localhost' IDENTIFIED BY 'your_password';
-- GRANT ALL PRIVILEGES ON quickbite.* TO 'quickbite_user'@'localhost';
-- FLUSH PRIVILEGES;
```

## Step 3: Update Environment Variables
Edit `.env.local` file:

```env
# MySQL Configuration
DB_HOST=localhost
DB_USER=root  # or 'quickbite_user' if you created one
DB_PASSWORD=your_mysql_root_password  # leave empty if no password
DB_NAME=quickbite
```

## Step 4: Test Connection
Run the backend server:
```bash
npm run server
```

You should see:
```
✅ MySQL connected successfully
📦 Database: quickbite
🚀 Server is running on http://localhost:5000
```

## Step 5: Start the App
```bash
# Terminal 1 - Backend
npm run server

# Terminal 2 - Frontend
npm run dev
```

## Troubleshooting

### Error: "Access denied for user 'root'@'localhost'"
- **Solution**: Set a password for root user or use a different user
- **Command**: `ALTER USER 'root'@'localhost' IDENTIFIED BY 'your_password';`

### Error: "Can't connect to MySQL server"
- **Solution**: Make sure MySQL service is running
- **Check**: `netstat -ano | findstr :3306` (default MySQL port)

### Error: "Database 'quickbite' does not exist"
- **Solution**: Run the SQL commands from Step 2

## Alternative: Use SQLite (if MySQL is too complex)
If MySQL setup is too complicated, I can switch to SQLite instead. Just let me know!