@echo off
chcp 65001 >nul 2>&1
cd /d "%~dp0"
echo.
echo  ============================================
echo   职场口语训练站 本地服务器
echo   打开后访问: http://localhost:8777
echo   关闭窗口即停止服务
echo  ============================================
echo.
"C:\Users\zhangyingying9\.workbuddy\binaries\python\versions\3.13.12\python.exe" -m http.server 8777
pause
