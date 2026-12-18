@echo off
setlocal
node "%~dp0ocr.mjs" %*
exit /b %ERRORLEVEL%
