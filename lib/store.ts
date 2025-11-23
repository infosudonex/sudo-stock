'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Stock, Portfolio, User, Holding } from './data';
import { stocks as initialStocks, portfolio as initialPortfolio, user as initialUser } from './data';

interface AppState {
  stocks: Stock[];
  portfolio: Portfolio;
  user: User;
  watchlist: string[]; // Array of stock IDs
  setStocks: (stocks: Stock[]) => void;
  setPortfolio: (portfolio: Portfolio) => void;
  setUser: (user: User) => void;
  buyStock: (stockId: string, shares: number, price: number) => void;
  sellStock: (stockId: string, shares: number, price: number) => void;
  getHolding: (stockId: string) => Holding | null;
  addToWatchlist: (stockId: string) => void;
  removeFromWatchlist: (stockId: string) => void;
  isInWatchlist: (stockId: string) => boolean;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
  stocks: initialStocks,
  portfolio: initialPortfolio,
  user: initialUser,
  watchlist: [],

  setStocks: (stocks) => set({ stocks }),
  setPortfolio: (portfolio) => set({ portfolio }),
  setUser: (user) => set({ user }),

  getHolding: (stockId) => {
    const holding = get().portfolio.holdings.find((h) => h.stockId === stockId);
    return holding || null;
  },

  addToWatchlist: (stockId) => {
    const { watchlist } = get();
    if (!watchlist.includes(stockId)) {
      set({ watchlist: [...watchlist, stockId] });
    }
  },

  removeFromWatchlist: (stockId) => {
    const { watchlist } = get();
    set({ watchlist: watchlist.filter((id) => id !== stockId) });
  },

  isInWatchlist: (stockId) => {
    return get().watchlist.includes(stockId);
  },

  buyStock: (stockId, shares, price) => {
    const state = get();
    const stock = state.stocks.find((s) => s.id === stockId);
    if (!stock) return;

    const totalCost = shares * price;
    if (state.user.balance < totalCost) {
      alert('Insufficient balance!');
      return;
    }

    const existingHolding = state.portfolio.holdings.find((h) => h.stockId === stockId);
    let updatedHoldings: Holding[];

    if (existingHolding) {
      // Update existing holding
      const totalShares = existingHolding.shares + shares;
      const totalCostBasis = existingHolding.avgPrice * existingHolding.shares + totalCost;
      const newAvgPrice = totalCostBasis / totalShares;
      const newValue = totalShares * stock.price;
      const newChange = newValue - totalCostBasis;
      const newChangePercent = (newChange / totalCostBasis) * 100;

      updatedHoldings = state.portfolio.holdings.map((h) =>
        h.stockId === stockId
          ? {
              ...h,
              shares: totalShares,
              avgPrice: newAvgPrice,
              currentPrice: stock.price,
              value: newValue,
              change: newChange,
              changePercent: newChangePercent,
            }
          : h
      );
    } else {
      // Create new holding
      const newHolding: Holding = {
        stockId: stock.id,
        symbol: stock.symbol,
        name: stock.name,
        shares: shares,
        avgPrice: price,
        currentPrice: stock.price,
        value: shares * stock.price,
        change: 0,
        changePercent: 0,
      };
      updatedHoldings = [...state.portfolio.holdings, newHolding];
    }

    // Calculate new portfolio totals
    const newTotalValue = updatedHoldings.reduce((sum, h) => sum + h.value, 0) + (state.user.balance - totalCost);
    const totalInvested = updatedHoldings.reduce((sum, h) => sum + h.avgPrice * h.shares, 0);
    const totalChange = newTotalValue - totalInvested - (state.user.balance - totalCost);
    const totalChangePercent = totalInvested > 0 ? (totalChange / totalInvested) * 100 : 0;

    set({
      user: {
        ...state.user,
        balance: state.user.balance - totalCost,
        totalInvested: totalInvested,
      },
      portfolio: {
        ...state.portfolio,
        holdings: updatedHoldings,
        totalValue: newTotalValue,
        totalChange: totalChange,
        totalChangePercent: totalChangePercent,
      },
    });
  },

  sellStock: (stockId, shares, price) => {
    const state = get();
    const existingHolding = state.portfolio.holdings.find((h) => h.stockId === stockId);
    if (!existingHolding || existingHolding.shares < shares) {
      alert('Insufficient shares!');
      return;
    }

    const proceeds = shares * price;
    const remainingShares = existingHolding.shares - shares;

    let updatedHoldings: Holding[];

    if (remainingShares === 0) {
      // Remove holding completely
      updatedHoldings = state.portfolio.holdings.filter((h) => h.stockId !== stockId);
    } else {
      // Update holding
      const stock = state.stocks.find((s) => s.id === stockId);
      if (!stock) return;

      const newValue = remainingShares * stock.price;
      const remainingCostBasis = existingHolding.avgPrice * remainingShares;
      const newChange = newValue - remainingCostBasis;
      const newChangePercent = remainingCostBasis > 0 ? (newChange / remainingCostBasis) * 100 : 0;

      updatedHoldings = state.portfolio.holdings.map((h) =>
        h.stockId === stockId
          ? {
              ...h,
              shares: remainingShares,
              currentPrice: stock.price,
              value: newValue,
              change: newChange,
              changePercent: newChangePercent,
            }
          : h
      );
    }

    // Calculate new portfolio totals
    const newBalance = state.user.balance + proceeds;
    const totalInvested = updatedHoldings.reduce((sum, h) => sum + h.avgPrice * h.shares, 0);
    const holdingsValue = updatedHoldings.reduce((sum, h) => sum + h.value, 0);
    const newTotalValue = holdingsValue + newBalance;
    const totalChange = newTotalValue - totalInvested - newBalance;
    const totalChangePercent = totalInvested > 0 ? (totalChange / totalInvested) * 100 : 0;

    set({
      user: {
        ...state.user,
        balance: newBalance,
        totalInvested: totalInvested,
      },
      portfolio: {
        ...state.portfolio,
        holdings: updatedHoldings,
        totalValue: newTotalValue,
        totalChange: totalChange,
        totalChangePercent: totalChangePercent,
      },
    });
      },
    }),
    {
      name: 'app-storage',
      partialize: (state) => ({ watchlist: state.watchlist }),
    }
  )
);

