@echo off
setlocal

REM 定义变量
set LOCAL_BUILD_DIR=dist
set REMOTE_USER=anxincat
set REMOTE_HOST=anxincat.top
set REMOTE_PORT=2222
set REMOTE_DIR=~/portal/

REM 构建项目
echo Building the React + Vite project...
call pnpm run build

REM 检查构建是否成功
if errorlevel 1 (
    echo Build failed. Exiting.
    exit /b 1
)

REM 上传构建的文件到远程服务器
echo Uploading files to remote server...
scp -P %REMOTE_PORT% -r %LOCAL_BUILD_DIR%\* %REMOTE_USER%@%REMOTE_HOST%:%REMOTE_DIR%

REM 检查上传是否成功
if errorlevel 1 (
    echo File upload failed. Exiting.
    exit /b 1
)

echo Files successfully uploaded to %REMOTE_HOST%:%REMOTE_DIR%

endlocal
exit /b 0
