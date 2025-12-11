# PowerShell deployment script for Digital Ocean
# Works on Windows without additional tools!

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Digital Ocean Deployment Script" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Check if dist folder exists
if (-not (Test-Path "dist")) {
    Write-Host "ERROR: dist folder not found!" -ForegroundColor Red
    Write-Host "Running build first..." -ForegroundColor Yellow
    npm run build
    if ($LASTEXITCODE -ne 0) {
        Write-Host "Build failed! Please fix errors first." -ForegroundColor Red
        Read-Host "Press Enter to exit"
        exit 1
    }
}

Write-Host ""
Write-Host "Please enter your Digital Ocean details:" -ForegroundColor Yellow
Write-Host ""

$DO_HOST = Read-Host "Enter your Digital Ocean IP address"
$DO_USER = Read-Host "Enter SSH username (default: root)"
if ([string]::IsNullOrWhiteSpace($DO_USER)) {
    $DO_USER = "root"
}

$DO_PATH = Read-Host "Enter target path (e.g., /var/www/html)"
if ([string]::IsNullOrWhiteSpace($DO_PATH)) {
    $DO_PATH = "/var/www/html"
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Deployment Configuration:" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Host: $DO_HOST" -ForegroundColor White
Write-Host "User: $DO_USER" -ForegroundColor White
Write-Host "Path: $DO_PATH" -ForegroundColor White
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

$CONFIRM = Read-Host "Deploy now? (y/n)"
if ($CONFIRM -ne "y" -and $CONFIRM -ne "Y") {
    Write-Host "Deployment cancelled." -ForegroundColor Yellow
    Read-Host "Press Enter to exit"
    exit 0
}

Write-Host ""
Write-Host "Deploying to Digital Ocean..." -ForegroundColor Yellow
Write-Host ""

# Check for OpenSSH (built into Windows 10/11)
$scpPath = Get-Command scp -ErrorAction SilentlyContinue

if ($scpPath) {
    Write-Host "Using Windows OpenSSH (scp)..." -ForegroundColor Green
    & scp -r dist/* "${DO_USER}@${DO_HOST}:${DO_PATH}/"

    if ($LASTEXITCODE -eq 0) {
        Write-Host ""
        Write-Host "========================================" -ForegroundColor Green
        Write-Host "Deployment completed successfully!" -ForegroundColor Green
        Write-Host "========================================" -ForegroundColor Green
        Write-Host ""
        Write-Host "Your site should now be live at:" -ForegroundColor Cyan
        Write-Host "http://$DO_HOST" -ForegroundColor White
        Write-Host ""
    } else {
        Write-Host ""
        Write-Host "Deployment failed! Please check your SSH credentials." -ForegroundColor Red
    }
} else {
    Write-Host "OpenSSH not found. Installing OpenSSH Client..." -ForegroundColor Yellow
    Write-Host ""
    Write-Host "To enable OpenSSH, run this command as Administrator:" -ForegroundColor Yellow
    Write-Host "Add-WindowsCapability -Online -Name OpenSSH.Client~~~~0.0.1.0" -ForegroundColor White
    Write-Host ""
    Write-Host "Or install Git for Windows from: https://git-scm.com/download/win" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "Alternative: Use Vercel for instant deployment:" -ForegroundColor Cyan
    Write-Host "  npm install -g vercel" -ForegroundColor White
    Write-Host "  vercel login" -ForegroundColor White
    Write-Host "  vercel --prod" -ForegroundColor White
    Write-Host ""
}

Read-Host "Press Enter to exit"

