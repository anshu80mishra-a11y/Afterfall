@echo off
title Afterfall Survival Game 3D - Offline Launcher
setlocal
set "GAME_DIR=%~dp0"
if exist "%GAME_DIR%index.html" (
    set "GAME_HTML=%GAME_DIR%index.html"
) else (
    set "GAME_HTML=%GAME_DIR%..\index.html"
)

echo Launching Afterfall Survival Game 3D (Offline)...
if exist "%ProgramFiles(x86)%\Microsoft\Edge\Application\msedge.exe" (
    start "" "%ProgramFiles(x86)%\Microsoft\Edge\Application\msedge.exe" --app="file:///%GAME_HTML:\=/%"
    exit /b 0
)
if exist "%ProgramFiles%\Microsoft\Edge\Application\msedge.exe" (
    start "" "%ProgramFiles%\Microsoft\Edge\Application\msedge.exe" --app="file:///%GAME_HTML:\=/%"
    exit /b 0
)
if exist "%ProgramFiles%\Google\Chrome\Application\chrome.exe" (
    start "" "%ProgramFiles%\Google\Chrome\Application\chrome.exe" --app="file:///%GAME_HTML:\=/%"
    exit /b 0
)
start "" "%GAME_HTML%"
exit /b 0
