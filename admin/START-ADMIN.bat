@echo off
title Sri Kandan Villas - Cross-Platform POS Server
where node >nul 2>&1
if %errorlevel%==0 (
  start "" /min cmd /c "node "%~dp0pos-server.mjs" --lan"
  timeout /t 1 /nobreak >nul
  where chrome >nul 2>&1 && (start "" chrome --app=http://127.0.0.1:8080/admin.html & exit /b 0)
  where msedge >nul 2>&1 && (start "" msedge --app=http://127.0.0.1:8080/admin.html & exit /b 0)
  start "" http://127.0.0.1:8080/admin.html
  exit /b 0
)
powershell -NoProfile -ExecutionPolicy Bypass -WindowStyle Minimized -File "%~dp0server.ps1"
