@echo off
echo Starting Healthcare Application...

echo.
echo Starting Backend (Spring Boot) on port 8080...
start "Backend" cmd /k "cd /d C:\Users\P12C4F5\Desktop\Healthcare && .\mvnw spring-boot:run"

echo.
echo Waiting 15 seconds for backend to start...
timeout 15 /nobreak

echo.
echo Starting Frontend (React) on port 3000...
start "Frontend" cmd /k "cd /d C:\Users\P12C4F5\Desktop\Healthcare\frontend && npm start"

echo.
echo Both servers are starting...
echo Backend: http://localhost:8080
echo Frontend: http://localhost:3000
echo.
echo Press any key to continue...
pause >nul