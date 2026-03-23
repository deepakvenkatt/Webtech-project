@echo off
echo Stopping any running Node processes...
taskkill /F /IM node.exe 2>nul
timeout /t 2 /nobreak
echo.
echo Starting Backend Server on port 5000...
start cmd /k "npm run server"
timeout /t 3 /nobreak
echo.
echo Starting Frontend on port 3000...
start cmd /k "npm run dev"
echo.
echo Backend: http://localhost:5000
echo Frontend: http://localhost:3000
echo.
pause
