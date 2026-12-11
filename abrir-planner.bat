@echo off
cd /d "%~dp0"
start "" /b pythonw "%~dp0server.py" --open
if errorlevel 1 (
  python "%~dp0server.py" --open
)
