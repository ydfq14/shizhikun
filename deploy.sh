#!/usr/bin/env bash
# 部署到 Linux 云服务器的脚本
# 使用：SERVER_USER=admin SERVER_IP=1.2.3.4 ./deploy.sh

set -euo pipefail

: "${SERVER_USER:?需要设置 SERVER_USER}"
: "${SERVER_IP:?需要设置 SERVER_IP}"
: "${REMOTE_DIR:=/var/www/personal-site}"
: "${SSH_PORT:=22}"

echo "==> 1/2  本地构建"
npm run build

echo "==> 2/2  上传 dist/ 到 ${SERVER_USER}@${SERVER_IP}:${REMOTE_DIR}"
rsync -avz --delete --progress \
  -e "ssh -p ${SSH_PORT}" \
  dist/ "${SERVER_USER}@${SERVER_IP}:${REMOTE_DIR}/"

echo "==> 完成。访问 http://${SERVER_IP} 验证。"