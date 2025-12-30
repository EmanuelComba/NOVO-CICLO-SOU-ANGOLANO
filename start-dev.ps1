<#
start-dev.ps1

Usage: run this from PowerShell (may require administrator for winget install).
It will attempt to install Node.js via winget if missing, then run `npm install` and `npm run dev`.
#>

Param()

function Write-ErrAndExit($msg) {
    Write-Host $msg -ForegroundColor Red
    exit 1
}

$projDir = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $projDir

Write-Host "Working directory: $projDir"

if (-not (Get-Command node -ErrorAction SilentlyContinue)) {
    Write-Host "Node.js not found on PATH." -ForegroundColor Yellow
    if (Get-Command winget -ErrorAction SilentlyContinue) {
        Write-Host "Attempting to install Node.js (LTS) via winget..." -ForegroundColor Cyan
        winget install --id OpenJS.NodeJS.LTS -e --accept-package-agreements --accept-source-agreements
        if ($LASTEXITCODE -ne 0) {
            Write-ErrAndExit "winget install failed. Install Node.js manually from https://nodejs.org/ and re-run this script."
        }
        Write-Host "Node.js installed. You may need to re-open your terminal for PATH changes to take effect." -ForegroundColor Green
        Write-Host "Re-running this script now in a new PowerShell process to pick up PATH changes..." -ForegroundColor Cyan
        Start-Process pwsh -ArgumentList "-NoExit","-Command","& '$PSCommandPath'" -Verb RunAs
        exit 0
    } else {
        Write-ErrAndExit "winget not available. Please install Node.js manually from https://nodejs.org/ and re-run this script."
    }
}

Write-Host "Node version: $(node --version)" -ForegroundColor Green

if (-not (Get-Command npm -ErrorAction SilentlyContinue)) {
    Write-ErrAndExit "npm not found even though node exists. Please check your Node installation."
}

Write-Host "Installing project dependencies (this may take a few minutes)..." -ForegroundColor Cyan
npm install
if ($LASTEXITCODE -ne 0) {
    Write-ErrAndExit "npm install failed. Check the output above for errors."
}

Write-Host "Starting dev server (npm run dev)..." -ForegroundColor Cyan
npm run dev
