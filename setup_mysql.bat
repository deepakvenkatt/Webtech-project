@echo off
echo Setting up MySQL for QuickBite...
echo.

echo 1. Make sure MySQL is installed and running
echo 2. Run this SQL in MySQL Workbench or command line:
echo.
type mysql_setup.sql
echo.
echo 3. Or run: mysql -u root -p ^< mysql_setup.sql
echo.
echo Press any key to start the servers...
pause >nul

echo.
echo Starting Backend Server...
start cmd /k "npm run server"

timeout /t 3 /nobreak >nul

echo.
echo Starting Frontend...
start cmd /k "npm run dev"

echo.
echo Backend: http://localhost:5000
echo Frontend: http://localhost:3000
echo.
pause