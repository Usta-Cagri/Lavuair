# System Patterns

## Architecture
- **React (Vite):** Frontend framework.
- **Context API:** Global state management for Theme and Language.
- **Custom Hook (`useAirQuality`):** Encapsulates WebSocket logic and connection state machine (SEARCHING -> LIVE -> DISCONNECTED).

## Design Patterns
- **Glassmorphism:** Used in the Navbar for a premium feel.
- **Minimalism:** Avoiding clutter; using sparklines instead of complex charts.
- **Conditional Rendering with Animations:** Using Framer Motion's `<AnimatePresence>` for smooth state transitions.

## Throttling
- The WebSocket payload is throttled/debounced to a maximum of 1 update per second to prevent React from re-rendering excessively.
