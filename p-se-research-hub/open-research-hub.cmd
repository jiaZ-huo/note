@echo off
chcp 65001 >nul
cd /d "%~dp0"

set "PAGE=%~dp0research-hub-standalone.html"
if not exist "%PAGE%" set "PAGE=%~dp0index.html"

if exist "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe" (
  start "" "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe" "%PAGE%"
  exit /b 0
)

if exist "C:\Program Files\Google\Chrome\Application\chrome.exe" (
  start "" "C:\Program Files\Google\Chrome\Application\chrome.exe" "%PAGE%"
  exit /b 0
)

start "" "%PAGE%"
