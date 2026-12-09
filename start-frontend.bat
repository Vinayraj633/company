@echo off
REM Starts the website on your computer (needs Node.js 18+).
cd /d "%~dp0"
if not exist node_modules call npm install
call npm run dev
pause
