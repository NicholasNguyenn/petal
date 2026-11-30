@echo off
rem Petal: start the local server (if it isn't already running) and open the builder. Usage: start.bat [port]
cd /d "%~dp0"
set PORT=%1
if "%PORT%"=="" set PORT=8770
curl -s -o nul http://127.0.0.1:%PORT%/ && goto open
where python >nul 2>nul || (echo Python 3 is needed: install it from python.org, then run start.bat again. & pause & exit /b 1)
start "Petal server" python serve.py %PORT%
set /a TRIES=0
:wait
timeout /t 1 /nobreak >nul
curl -s -o nul http://127.0.0.1:%PORT%/ && goto open
set /a TRIES+=1
if %TRIES% lss 30 goto wait
echo Petal did not start. Check the "Petal server" window for the error. & pause & exit /b 1
:open
start "" http://127.0.0.1:%PORT%/
