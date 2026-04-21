import { useState, useEffect, useRef, useCallback } from 'react';
import { throttle } from 'lodash';

export const CONNECTION_STATES = {
  SEARCHING: 'SEARCHING',
  LIVE: 'LIVE',
  DISCONNECTED: 'DISCONNECTED',
};

// PLACEHOLDER: Set your actual ESP32 WebSocket URL here.
const WS_URL = 'ws://esp32-local-ip:81';

export const useAirQuality = () => {
  const [connectionState, setConnectionState] = useState(CONNECTION_STATES.SEARCHING);
  const [data, setData] = useState({ pm25: 0, pm10: 0, history: [] });
  const wsRef = useRef(null);
  
  // Throttle updates to max 1 per second to prevent re-render fatigue
  // We use useCallback to memoize the throttled function
  const updateData = useCallback(
    throttle((newData) => {
      setData((prev) => {
        const newHistory = [...prev.history, newData].slice(-10); // Keep last 10 points for sparkline
        return {
          pm25: newData.pm25,
          pm10: newData.pm10,
          history: newHistory,
        };
      });
    }, 1000),
    []
  );

  useEffect(() => {
    let mockInterval;
    let reconnectTimeout;

    const connect = () => {
      setConnectionState(CONNECTION_STATES.SEARCHING);
      
      try {
        // In a real scenario, you'd use new WebSocket(WS_URL)
        // For this UI mockup, we'll simulate the connection sequence.
        
        // MOCK CONNECTION SEQUENCE:
        // 1. Searching for 2 seconds
        // 2. LIVE state simulating incoming WS messages
        // 3. Disconnect randomly every ~20 seconds to show the disconnected state.

        reconnectTimeout = setTimeout(() => {
          setConnectionState(CONNECTION_STATES.LIVE);
          
          // Simulate incoming data
          mockInterval = setInterval(() => {
            // Generate random but slightly varying numbers
            const mockPayload = {
              pm25: Math.max(0, Math.floor(20 + Math.random() * 15 - 5)),
              pm10: Math.max(0, Math.floor(40 + Math.random() * 20 - 10)),
              timestamp: Date.now()
            };
            
            // Pass to throttled updater
            updateData(mockPayload);

            // Random disconnection logic (for demonstration purposes)
            if (Math.random() < 0.05) {
              setConnectionState(CONNECTION_STATES.DISCONNECTED);
              clearInterval(mockInterval);
              // Auto-reconnect after 3 seconds
              setTimeout(connect, 3000);
            }
          }, 500); // Emitting every 500ms, but throttled to 1000ms

        }, 2000);
        
        /*
        // REAL WEBSOCKET IMPLEMENTATION TEMPLATE:
        wsRef.current = new WebSocket(WS_URL);
        
        wsRef.current.onopen = () => {
          setConnectionState(CONNECTION_STATES.LIVE);
        };
        
        wsRef.current.onmessage = (event) => {
          try {
            const payload = JSON.parse(event.data);
            // Expected payload: { "pm25": 12, "pm10": 24 }
            updateData({ pm25: payload.pm25, pm10: payload.pm10, timestamp: Date.now() });
          } catch (e) {
            console.error("Failed to parse WS data", e);
          }
        };
        
        wsRef.current.onclose = () => {
          setConnectionState(CONNECTION_STATES.DISCONNECTED);
          // Attempt to reconnect
          setTimeout(connect, 3000);
        };
        
        wsRef.current.onerror = (error) => {
          console.error("WebSocket Error: ", error);
          wsRef.current.close();
        };
        */

      } catch (error) {
        console.error("Connection failed", error);
        setConnectionState(CONNECTION_STATES.DISCONNECTED);
      }
    };

    connect();

    return () => {
      if (mockInterval) clearInterval(mockInterval);
      if (reconnectTimeout) clearTimeout(reconnectTimeout);
      if (wsRef.current) wsRef.current.close();
      updateData.cancel(); // Cancel pending throttled calls
    };
  }, [updateData]);

  return { connectionState, data };
};
