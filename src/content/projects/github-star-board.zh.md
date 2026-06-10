---
title: GitHub 项目 1 小时 Star 增量实时排行榜
locale: zh
role: 后端开发
period: 2025.11 - 2025.12
summary: 面向 GitHub 项目热度实时监控的数据可视化系统。后端定时统计小时 Star 增量，前端 5 秒轮询实现榜单准实时刷新。
stack:
  - C++
  - 自研 TinyWebServer
  - Linux Epoll
  - MySQL
  - JavaScript
  - 数据可视化
highlights:
  - 自研 C++ TinyWebServer（Epoll + 线程池）作为高并发服务底座
  - 后端定时任务计算"一小时 Star 增量"，用 MySQL 持久化项目历史数据
  - 前端 5 秒级高频轮询，实现榜单准实时刷新
  - 解决传统 GitHub 项目热度页数据更新滞后问题
featured: true
order: 3
tags:
  - C++
  - 数据可视化
  - 高并发
pubDate: 2025-12-15
slug: github-star-board
---

针对 GitHub 项目热度变化快、传统榜单页面更新滞后的痛点，本系统构建了一套**准实时**数据可视化监控平台。

## 系统设计

- **后端**：自研 C++ TinyWebServer（Linux Epoll + 线程池）做高并发服务
- **存储**：MySQL 持久化项目历史数据，支持小时粒度聚合
- **数据流**：后端定时统计"1 小时 Star 增量"，前端 5 秒高频轮询
- **前端**：动态渲染排行榜，支持图表可视化

## 价值

让开源项目运营者能**准实时**把握自己项目的热度变化，告别"几天才看到"的延迟。