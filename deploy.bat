@echo off
REM Automated deployment script for Digital Ocean
REM No FileZilla needed!

echo ========================================
echo Digital Ocean Deployment Script
echo ========================================
echo.

REM Check if dist folder exists
if not exist "dist\" (
    echo ERROR: dist folder not found!
    echo Running build first...
    call npm run build
    if errorlevel 1 (
        echo Build failed! Please fix errors first.
        pause
        exit /b 1
    )
)

echo.
echo Please enter your Digital Ocean details:
echo.

set /p DO_HOST="Enter your Digital Ocean IP address: "
set /p DO_USER="Enter SSH username (default: root): "
if "%DO_USER%"=="" set DO_USER=root

set /p DO_PATH="Enter target path (e.g., /var/www/html): "
if "%DO_PATH%"=="" set DO_PATH=/var/www/html

echo.
echo ========================================
echo Deployment Configuration:
echo ========================================
echo Host: %DO_HOST%
echo User: %DO_USER%
echo Path: %DO_PATH%
echo ========================================
echo.

set /p CONFIRM="Deploy now? (y/n): "
if /i not "%CONFIRM%"=="y" (
    echo Deployment cancelled.
    pause
    exit /b 0
)

echo.
echo Deploying to Digital Ocean...
echo.

REM Using SCP to deploy (requires SSH/SCP available on Windows)
REM Option 1: If you have Git Bash or WSL
where bash >nul 2>nul
if %errorlevel% equ 0 (
    echo Using bash/scp...
    bash -c "scp -r dist/* %DO_USER%@%DO_HOST%:%DO_PATH%/"
    goto :deployed
)

REM Option 2: If you have pscp (PuTTY)
where pscp >nul 2>nul
if %errorlevel% equ 0 (
    echo Using pscp...
    pscp -r dist\* %DO_USER%@%DO_HOST%:%DO_PATH%/
    goto :deployed
)

REM Option 3: If you have rsync (from Git Bash/WSL)
where rsync >nul 2>nul
if %errorlevel% equ 0 (
    echo Using rsync...
    rsync -avz --delete dist/ %DO_USER%@%DO_HOST%:%DO_PATH%/
    goto :deployed
)

REM No tools found
echo.
echo ERROR: No deployment tools found!
echo.
echo Please install one of these:
echo 1. Git for Windows (includes bash and scp): https://git-scm.com/download/win
echo 2. PuTTY (includes pscp): https://www.putty.org/
echo 3. WSL (Windows Subsystem for Linux)
echo.
echo Or use the manual command:
echo scp -r dist/* %DO_USER%@%DO_HOST%:%DO_PATH%/
echo.
pause
exit /b 1

:deployed
echo.
echo ========================================
echo Deployment completed!
echo ========================================
echo.
echo Your site should now be live at:
echo http://%DO_HOST%
echo.
pause

