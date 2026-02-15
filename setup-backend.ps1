# Quick Setup Script for Web Scraping Backend

Write-Host "🚀 Setting up Product Comparison Web Scraping Backend..." -ForegroundColor Cyan
Write-Host ""

# Navigate to backend directory
Set-Location -Path "backend"

Write-Host "📦 Installing dependencies..." -ForegroundColor Yellow
try {
    npm install
    Write-Host "✅ Dependencies installed successfully!" -ForegroundColor Green
} catch {
    Write-Host "❌ Failed to install dependencies. Please run manually:" -ForegroundColor Red
    Write-Host "   cd backend" -ForegroundColor White
    Write-Host "   npm install" -ForegroundColor White
    exit 1
}

Write-Host ""
Write-Host "✅ Setup complete!" -ForegroundColor Green
Write-Host ""
Write-Host "📝 Next steps:" -ForegroundColor Cyan
Write-Host "   1. Start the backend server:" -ForegroundColor White
Write-Host "      npm start" -ForegroundColor Yellow
Write-Host ""
Write-Host "   2. In a new terminal, start the frontend:" -ForegroundColor White
Write-Host "      cd .." -ForegroundColor Yellow
Write-Host "      npm run dev" -ForegroundColor Yellow
Write-Host ""
Write-Host "🎉 Your web scraping backend is ready!" -ForegroundColor Cyan
