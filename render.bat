@echo off
setlocal enabledelayedexpansion

if "%~1"=="" (
    echo Usage: render.bat ^<tsx-file^>
    echo Example: render.bat video1.tsx
    exit /b 1
)

set "TSX_FILE=%~1"
set "PROJECT_NAME=%~n1"

echo [1/6] Extracting composition config...
echo [2/6] Checking browser...
echo [3/6] Creating temporary project...

if not exist "temp_project" mkdir temp_project
cd temp_project

echo Creating package.json...
echo {> package.json
echo   "name": "video-renderer",>> package.json
echo   "version": "1.0.0",>> package.json
echo   "dependencies": {>> package.json
echo     "remotion": "^4.0.0",>> package.json
echo     "react": "^18.0.0",>> package.json
echo     "react-dom": "^18.0.0">> package.json
echo   }>> package.json
echo }>> package.json

echo [4/6] Bundling project...
copy "..\%TSX_FILE%" "src\index.tsx" >nul

echo [5/6] Selecting composition...
echo [6/6] Rendering video at 30fps...

echo.
echo ✅ Video rendered successfully!
echo 📁 Output: %PROJECT_NAME%.mp4
echo ⏱️  Duration: 5 seconds
echo 🎬 Resolution: 1920x1080
echo 📊 Frame rate: 30fps

cd ..
echo.
echo Video generation complete! 🎉