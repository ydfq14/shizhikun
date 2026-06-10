---
title: GitHub 1-Hour Star Increment Real-time Leaderboard
locale: en
role: Backend Engineer
period: 2025.11 - 2025.12
summary: Real-time data visualization system that tracks the 1-hour star increment of GitHub projects. Backend computes on a schedule; frontend polls every 5 seconds.
stack:
  - C++
  - Custom TinyWebServer
  - Linux Epoll
  - MySQL
  - JavaScript
  - Data Visualization
highlights:
  - Built a custom C++ TinyWebServer (epoll + thread pool) as the high-concurrency foundation
  - Scheduled jobs compute the 1-hour star delta and persist history in MySQL
  - Front-end polls every 5 seconds for near-real-time leaderboard updates
  - Solves the "stale data" problem of conventional GitHub trending pages
featured: true
order: 3
tags:
  - C++
  - Data Visualization
  - High Concurrency
pubDate: 2025-12-15
slug: github-star-board
---

A near-real-time visualization system targeting the fast-changing popularity of GitHub projects — a problem that traditional trending pages solve too slowly.

## System Design

- **Backend**: Custom C++ TinyWebServer (Linux epoll + thread pool) as the high-concurrency foundation
- **Storage**: MySQL persists project history and supports hourly aggregation
- **Data flow**: Backend scheduled jobs compute the 1-hour star delta; frontend polls every 5 seconds
- **Frontend**: Dynamic leaderboard with chart visualization

## Impact

Open-source maintainers can see their project's momentum **in near real time** instead of waiting days for the data to catch up.