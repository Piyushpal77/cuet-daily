@echo off
setlocal
cd /d "%~dp0"

echo Checking for local updates to sync with GitHub...

git status --porcelain | findstr /r "." >nul
if %errorlevel%==0 (
    echo Local changes detected. Committing and pushing to GitHub...
    git add -A
    for /f "delims=" %%i in ('powershell -NoProfile -Command "Get-Date -Format 'yyyy-MM-dd HH:mm'"') do set "NOW=%%i"
    git commit -m "Update UG Daily Prep (%NOW%)"
    if errorlevel 1 (
        echo [Error] Git commit failed.
        pause
        exit /b 1
    )
    git push origin main
    if errorlevel 1 (
        echo [Error] Git push failed. Check your internet connection or GitHub credentials.
        pause
        exit /b 1
    )
    echo Successfully pushed updates to GitHub!
) else (
    for /f %%i in ('git rev-list --count origin/main..HEAD 2^>nul') do set "AHEAD=%%i"
    if defined AHEAD if not "%AHEAD%"=="0" (
        echo Pushing unpushed commits to GitHub...
        git push origin main
        if errorlevel 1 (
            echo [Error] Git push failed. Check your internet connection or GitHub credentials.
            pause
            exit /b 1
        )
        echo Successfully pushed updates to GitHub!
    ) else (
        echo Already up to date with GitHub.
    )
)

start "" "%~dp0index.html"
endlocal
