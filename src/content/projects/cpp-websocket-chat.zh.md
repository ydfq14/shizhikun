---
title: 网页版聊天室
locale: zh
role: 全栈工程师
period: 2026.01 - 2026.03
summary: 基于自研 C++ Web 服务器内核开发实时多人在线聊天室，采用 WebSocket 全双工通信，承载数千并发连接毫秒级延迟。
stack:
  - C++
  - WebSocket
  - Linux Epoll
  - 线程池
  - 自研 Web 服务器
  - JavaScript
  - HTML/CSS
highlights:
  - 从零自研 C++ Web 服务器内核，承载 WebSocket 长连接
  - 基于 Linux Epoll + 线程池高并发架构，承载数千条并发 WebSocket 连接
  - 完整功能：上下线提醒、群聊广播、私聊、心跳保活、在线列表动态刷新
  - 消息延迟达到毫秒级别
featured: true
order: 2
tags:
  - C++
  - 高并发
  - WebSocket
pubDate: 2026-03-15
slug: cpp-websocket-chat
---

基于自研 C++ Web 服务器内核开发的实时多人在线聊天室。不同于传统 HTTP 请求-响应模式，本项目采用 **WebSocket 协议**实现浏览器与服务器之间的**全双工长连接**通信。

## 功能特性

- 用户**上下线实时通知**
- **群聊消息广播**
- **私聊**（可选对方）
- **心跳保活**
- **在线用户列表**动态更新

## 后端架构

- 自研 C++ Web 服务器内核（复用 TinyWebServer / 进一步扩展）
- **Linux Epoll + 线程池**高并发模型
- 压测承载**数千条**并发 WebSocket 连接
- 消息端到端**毫秒级**延迟

## 验证

通过 Web 浏览器压测工具验证高并发场景下的连接稳定性与典型场景的应答响应。