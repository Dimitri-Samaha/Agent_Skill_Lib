@echo off
rem Double-click to run the website on this computer, then open http://localhost:8080
cd /d "%~dp0"
echo Website running at http://localhost:8080  (close this window to stop it)
start "" http://localhost:8080
python -m http.server 8080 --bind 127.0.0.1
