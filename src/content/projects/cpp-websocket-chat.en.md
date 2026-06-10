---
title: Web-based Real-time Chat Room
locale: en
role: Full-stack Engineer
period: 2026.01 - 2026.03
summary: Real-time multi-user chat room built on a self-developed C++ Web server core. WebSocket full-duplex with thousands of concurrent connections and millisecond latency.
stack:
  - C++
  - WebSocket
  - Linux Epoll
  - Thread Pool
  - Custom Web Server
  - JavaScript
  - HTML/CSS
highlights:
  - "Built the C++ Web server core from scratch to serve WebSocket connections"
  - "High-concurrency architecture on Linux epoll + thread pool, handling thousands of concurrent WebSocket connections"
  - "Shipped — join/leave notifications, group broadcast, private messaging, heartbeat keep-alive, dynamic online list"
  - "End-to-end message latency at the millisecond level"
featured: true
order: 2
tags:
  - C++
  - High Concurrency
  - WebSocket
pubDate: 2026-03-15
slug: cpp-websocket-chat
---

A real-time multi-user chat room built on a self-developed C++ Web server core. Unlike the classic HTTP request/response model, the project uses **WebSocket** to keep **full-duplex long-lived connections** between browsers and the server.

## Features

- Real-time **join / leave notifications**
- **Group broadcast**
- **Private messaging** (recipient selected by user)
- **Heartbeat keep-alive**
- Dynamic **online user list**

## Backend Architecture

- Self-developed C++ Web server core (extending the TinyWebServer foundation)
- **Linux epoll + thread pool** high-concurrency model
- Stress-tested with **thousands** of concurrent WebSocket connections
- **Millisecond** end-to-end message latency

## Verification

Browser-side load testing validated connection stability under high concurrency and end-to-end responsiveness for typical chat scenarios.