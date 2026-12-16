@echo off
set "ADMIN_DIR=%~dp0"
set "TARGET=%ADMIN_DIR%START-ADMIN.bat"
set "ICON=%ADMIN_DIR%favicon.ico"
powershell -NoProfile -ExecutionPolicy Bypass -Command "$ws = New-Object -ComObject WScript.Shell; $s = $ws.CreateShortcut([Environment]::GetFolderPath('Desktop') + '\Sri Kandan Villas POS.lnk'); $s.TargetPath = '%TARGET%'; $s.WorkingDirectory = '%ADMIN_DIR%'; $s.IconLocation = '%ICON%'; $s.WindowStyle = 7; $s.Save()"
echo Desktop shortcut "Sri Kandan Villas POS" created!
pause
