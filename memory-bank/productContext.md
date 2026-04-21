# Product Context

## Why this project exists
To provide users with a sleek, premium, and ultra-minimalist interface for monitoring real-time air quality data (PM2.5 and PM10) from an ESP32 sensor.

## Problems it solves
Traditional air quality dashboards are often cluttered, overly complex, or lack modern aesthetics. Lavuair solves this by focusing purely on essential metrics with smooth animations and a distraction-free environment.

## How it should work
1. Connects to a WebSocket server (ESP32) automatically.
2. Displays a "Searching" state while connecting.
3. Shows real-time gauges and sparklines when connected.
4. Smoothly transitions to a "Disconnected" state if the connection is lost.
5. Allows users to switch between Light/Dark themes and English/Turkish languages.
