@echo off
echo Starting Backend Server...
start cmd /k "cd backend && npm start"

echo Starting Frontend Server...
start cmd /k "npm run dev"

echo Both servers are starting in new windows!
