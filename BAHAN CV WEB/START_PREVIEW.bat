@echo off
title Portofolio Diki Septiadi - Local Preview
cd /d "%~dp0"
echo Menjalankan server lokal Portofolio Diki Septiadi di http://127.0.0.1:8140 ...
start "" "http://127.0.0.1:8140"
node preview-server.js
pause
