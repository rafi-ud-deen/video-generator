@echo off
if "%~1"=="" (
    echo Usage: real-render.bat ^<tsx-file^>
    exit /b 1
)

copy "%~1" "src\index.tsx"
npm install
npx remotion render src/index.tsx Video "%~n1.mp4"