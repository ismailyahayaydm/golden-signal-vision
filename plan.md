# GoldSignal AI - Intraday Gold Trading Signals

A premium gold trading signal application designed for accuracy and speed.

## Features
- **Live Gold Price Feed**: Simulated real-time XAU/USD price tracking.
- **Intraday Signals**: Accurate Buy/Sell signals with Entry, TP (Take Profit), and SL (Stop Loss).
- **Market Sentiment**: Bullish vs Bearish analysis for the current session.
- **Signal History**: Track past performance and accuracy.
- **Bilingual Support**: English and Hausa interface options.
- **Premium Design**: Dark-themed luxury interface with gold accents.

## Tech Stack
- React 19, Vite, Tailwind CSS
- Lucide React (Icons)
- Framer Motion (Animations)
- Sonner (Notifications)
- Recharts (Simple trend visualization)

## Component Structure
1. `Navbar`: Responsive header with language toggle.
2. `Hero`: Landing page section with high-quality gold imagery.
3. `Dashboard`: Main interface containing:
   - `PriceTicker`: Real-time price simulation.
   - `SignalList`: Active intraday signals.
   - `AnalysisSection`: Technical indicators and sentiment.
   - `HistoryTable`: Previous signal results.
4. `Footer`: Disclaimer and contact.

## Implementation Details
- Use `framer-motion` for page transitions and card entrances.
- Use `sonner` for "New Signal" alerts.
- Data will be mocked but updated via `setInterval` to simulate live market movement.
- Colors: Deep Navy (#0F172A), Gold (#D4AF37), Emerald (Success), Rose (Danger).
