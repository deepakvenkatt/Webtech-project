# MongoDB Compass Quick Reference

## 🎯 What is MongoDB Compass?

MongoDB Compass is the official GUI (Graphical User Interface) for MongoDB. It allows you to:
- View databases and collections
- Browse documents (records)
- See data in real-time
- Filter, sort, and search data
- Create, update, and delete records
- Visualize data relationships

---

## 📥 Installation

### Download
Visit: https://www.mongodb.com/products/tools/compass

Select your OS:
- **Windows**: `.msi` installer
- **Mac**: `.dmg` installer  
- **Linux**: `.tar.gz` or package manager

### Installation Steps
1. Download the installer
2. Run and follow the setup wizard
3. Launch MongoDB Compass

---

## 🔗 Connection Setup

### For Local MongoDB

1. **Open MongoDB Compass**
2. **Click "New Connection"** (or use default)
3. **Connection String**:
   ```
   mongodb://localhost:27017
   ```
4. **Click "Connect"**
5. **Wait for connection** (2-3 seconds)

### For MongoDB Atlas (Cloud)

1. **Open MongoDB Compass**
2. **Click "New Connection"**
3. **Paste your connection string**:
   ```
   mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/quickbite
   ```
4. **Click "Connect"**

---

## 📂 Navigating Your Data

### View Your QuickBite Database

1. **Left Sidebar** → Find `quickbite` database
2. **Expand it** → Click the arrow
3. **Click `users` collection**

### What You'll See

```
Collections:
├── users (your registered users)
```

---

## 👥 User Document Structure

Each user document in MongoDB Compass will show:

```
{
  _id: ObjectId("..."),
  fullName: "John Doe",
  email: "john@example.com",
  password: "$2a$10$...",  // Hashed (encrypted)
  phone: "",
  address: "",
  createdAt: 2026-03-21T10:30:00.000Z,
  updatedAt: 2026-03-21T10:30:00.000Z
}
```

---

## 🔍 Common Tasks in MongoDB Compass

### View All Users
1. Click on `users` collection
2. All documents appear in table view
3. Scroll through or use pagination

### View User Details
1. Click on any user document
2. Expand the document
3. See all fields with values

### Search Users
1. Click on `users` collection
2. In filter box, type:
   ```json
   { "email": "john@example.com" }
   ```
3. Click "Find"

### Sort Users
1. **By Registration Date (Newest First)**
   ```json
   { "createdAt": -1 }
   ```

### Count Users
1. Right-click `users` collection
2. Click "Aggregation"
3. You'll see total document count

### Delete Test User
1. Find the user document
2. Click the trash icon
3. Confirm deletion

---

## 📊 Document Views

### Table View (Default)
- Shows all fields in columns
- Good for comparing multiple users
- Sortable columns

### JSON View
- Click document to expand
- See full JSON structure
- Good for deep inspection

### Schema Validation
- Click "Schema" tab
- See field types
- Check unique constraints

---

## 🛠️ Advanced Features

### Export Data
1. Click on collection
2. Click "..." menu
3. Select "Export Collection"
4. Choose format (JSON, CSV)

### Import Data
1. Click on collection
2. Click "..." menu
3. Select "Import Collection"
4. Upload JSON/CSV file

### Run Aggregation
1. Right-click collection
2. Click "Aggregation"
3. Build aggregation pipeline
4. See results

---

## ✅ Verification Checklist

After registering a user through the app:

- [ ] MongoDB Compass shows connection ✅
- [ ] `quickbite` database exists ✅
- [ ] `users` collection shows up ✅
- [ ] Can see user document ✅
- [ ] User has all fields (fullName, email, etc.) ✅
- [ ] Password is hashed (starts with `$2a$`) ✅
- [ ] createdAt has current timestamp ✅

---

## 🔐 Security Tips

1. **Never share connection strings** with passwords
2. **Don't expose MongoDB port** publicly (use private networks)
3. **Use strong passwords** for MongoDB users
4. **Enable IP whitelist** in MongoDB Atlas
5. **Use authentication** for production databases

---

## 📍 Understanding Hashed Passwords

When you see a password like:
```
$2a$10$fB8CY5gZvLqALxPbR9X1dOkD7XJnL8mK9pQ...
```

This is a **hashed password** created by bcryptjs:
- `$2a$` = bcrypt algorithm
- `10` = salt rounds (cost factor)
- Rest = the encrypted password
- **Cannot be reversed to plain text** (that's good!)

---

## 🎯 Key Insights from Your Data

You can learn from your MongoDB data:

1. **How many users registered?**
   - Count of documents in `users` collection

2. **When did they register?**
   - Check `createdAt` timestamps

3. **What emails are registered?**
   - See all `email` fields

4. **Are duplicates prevented?**
   - Email field is unique
   - Cannot register same email twice

---

## 🐛 Troubleshooting

| Issue | Solution |
|-------|----------|
| Cannot connect | Ensure MongoDB is running: `net start MongoDB` |
| Connection timeout | Check network access in MongoDB Atlas settings |
| No `quickbite` database | Register a user first to create it |
| `users` collection empty | Check if registration was successful |
| See invalid JSON | Refresh the page or reconnect |

---

## 💡 Tips & Tricks

1. **Keyboard Shortcuts**:
   - `Ctrl+K` = Command palette
   - `Ctrl+/` = Toggle sidebar

2. **Right-click Menu**:
   - Create indexes
   - Export/Import data
   - Modify schema
   - Delete collection

3. **Performance**:
   - Create indexes on frequently queried fields
   - Limit result set for large collections
   - Use aggregation for complex queries

---

## 📚 Learn More

- MongoDB Compass Docs: https://www.mongodb.com/docs/compass/
- MongoDB Query Language: https://docs.mongodb.com/manual/reference/method/
- Aggregation Pipeline: https://docs.mongodb.com/manual/reference/operator/aggregation/

---

## 🎉 Success!

You're now ready to:
- ✅ Connect MongoDB Compass
- ✅ View your users
- ✅ Monitor registrations
- ✅ Verify authentication data
- ✅ Debug issues in real-time

**Happy exploring!** 🚀
