# Kite Trading App

A full-stack trading application using the [Zerodha Kite Connect API](https://kite.trade/).

## Project Structure

```
kite-trading-app/
├── backend/       # Node.js + Express + KiteConnect
└── frontend/      # React + TypeScript
```

## Prerequisites

- Node.js 18+
- A Zerodha account with [Kite Connect API access](https://developers.kite.trade/)

## Setup

### 1. Clone and configure

```bash
git clone https://github.com/nagarjunaapps14-wq/kite-trading-app.git
cd kite-trading-app
cp .env.example backend/.env
```

Edit `backend/.env` and add your `KITE_API_KEY` and `KITE_API_SECRET`.

### 2. Start the backend

```bash
cd backend
npm install
npm run dev
```

### 3. Start the frontend

```bash
cd frontend
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000) and click **Login with Zerodha Kite**.

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/auth/login` | Get Kite login URL |
| POST | `/api/auth/session` | Exchange request token for access token |
| GET | `/api/auth/profile` | Get user profile |
| GET | `/api/portfolio/holdings` | Get holdings |
| GET | `/api/portfolio/positions` | Get positions |
| GET | `/api/portfolio/margins` | Get margins |
| GET | `/api/orders` | Get all orders |
| POST | `/api/orders` | Place an order |
| DELETE | `/api/orders/:variety/:orderId` | Cancel an order |
| GET | `/api/market/quotes` | Get live quotes |
| GET | `/api/market/search` | Search instruments |
| GET | `/api/market/historical/:token` | Get historical OHLC data |
