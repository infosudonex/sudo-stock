# Invest - Stock Exchange App

A modern, full-featured stock exchange application built with Next.js, TypeScript, and Tailwind CSS. Track stocks, manage your portfolio, and monitor your investments with a beautiful, responsive UI.

## Features

- 📊 **Dashboard**: Overview of your portfolio with charts and key metrics
- 📈 **Stocks**: Browse and search through available stocks with real-time data
- 💼 **Portfolio**: Detailed view of all your holdings and performance
- 👤 **Profile**: Manage your account settings and preferences
- 📱 **Responsive Design**: Works seamlessly on desktop and mobile devices
- 🎨 **Modern UI**: Beautiful, intuitive interface with dark mode support

## Tech Stack

- **Next.js 16** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **Recharts** - Beautiful charts and data visualization
- **Lucide React** - Modern icon library

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
invest/
├── app/                    # Next.js app directory
│   ├── dashboard/         # Dashboard page
│   ├── stocks/            # Stocks listing and detail pages
│   ├── portfolio/         # Portfolio page
│   ├── profile/           # Profile page
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page (redirects to dashboard)
├── components/            # Reusable components
│   ├── Navbar.tsx         # Navigation component
│   ├── StockCard.tsx      # Stock card component
│   └── PortfolioChart.tsx # Portfolio chart component
├── lib/                   # Utilities and data
│   └── data.ts            # Dummy data for stocks and portfolio
└── public/                # Static assets
```

## Pages

### Dashboard (`/dashboard`)
- Portfolio overview with total value and gains/losses
- Interactive portfolio performance chart
- Quick view of recent holdings
- Key metrics cards

### Stocks (`/stocks`)
- Browse all available stocks
- Search functionality
- Stock cards with price, change, and volume
- Click to view detailed stock information

### Stock Detail (`/stocks/[id]`)
- Detailed stock information
- Current price, change, volume, market cap
- Open, high, low, previous close
- Buy/Sell action buttons

### Portfolio (`/portfolio`)
- Complete list of all holdings
- Detailed table with shares, prices, and values
- Total portfolio value and gain/loss summary
- Performance metrics

### Profile (`/profile`)
- User profile information
- Account settings and preferences
- Notification toggles
- Security settings

## Dummy Data

The app comes with pre-populated dummy data including:
- 10 popular stocks (AAPL, GOOGL, MSFT, AMZN, TSLA, META, NVDA, JPM, V, JNJ)
- Sample user portfolio with 5 holdings
- Portfolio performance chart data
- User profile information

## Customization

You can easily customize the app by:
- Modifying stock data in `lib/data.ts`
- Updating styles in `app/globals.css`
- Adding new components in `components/`
- Creating new pages in `app/`

## License

MIT
