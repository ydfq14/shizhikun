# 部署到 Linux 云服务器的脚本
# 使用：.\deploy.ps1  （先在 PowerShell 里设好 $env:SERVER_USER / $env:SERVER_IP）

$ErrorActionPreference = 'Stop'

if (-not $env:SERVER_USER) { throw "需要设置 `$env:SERVER_USER" }
if (-not $env:SERVER_IP)   { throw "需要设置 `$env:SERVER_IP" }
$remoteDir = if ($env:REMOTE_DIR) { $env:REMOTE_DIR } else { '/var/www/personal-site' }
$sshPort   = if ($env:SSH_PORT)   { $env:SSH_PORT   } else { '22' }

Write-Host "==> 1/2  本地构建" -ForegroundColor Cyan
npm run build

Write-Host "==> 2/2  上传 dist/ 到 ${env:SERVER_USER}@${env:SERVER_IP}:${remoteDir}" -ForegroundColor Cyan

# 先确保远端目录存在
ssh -p $sshPort "${env:SERVER_USER}@${env:SERVER_IP}" "mkdir -p $remoteDir"

# 用 scp 同步（PowerShell 自带）
# 因为 scp 不支持 --delete，先用 ssh + rm 清空再传
ssh -p $sshPort "${env:SERVER_USER}@${env:SERVER_IP}" "rm -rf $remoteDir/*"
scp -P $sshPort -r dist/* "${env:SERVER_USER}@${env:SERVER_IP}:${remoteDir}/"

Write-Host "==> 完成。访问 http://${env:SERVER_IP} 验证。" -ForegroundColor Green