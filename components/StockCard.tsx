'use client';

import { useState } from 'react';
import { Stock } from '@/lib/data';
import { TrendingUp, TrendingDown, ArrowUpCircle, ArrowDownCircle, Heart } from 'lucide-react';
import Link from 'next/link';
import BuySellModal from './BuySellModal';
import { useAppStore } from '@/lib/store';

interface StockCardProps {
  stock: Stock;
  showActions?: boolean;
}

export default function StockCard({ stock, showActions = false }: StockCardProps) {
  const [buyModalOpen, setBuyModalOpen] = useState(false);
  const [sellModalOpen, setSellModalOpen] = useState(false);
  const { getHolding, buyStock, sellStock, isInWatchlist, addToWatchlist, removeFromWatchlist } = useAppStore();
  const currentHolding = getHolding(stock.id);
  const inWatchlist = isInWatchlist(stock.id);
  const isPositive = stock.change >= 0;

  const handleWatchlistToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (inWatchlist) {
      removeFromWatchlist(stock.id);
    } else {
      addToWatchlist(stock.id);
    }
  };

  const handleTransaction = (stockId: string, type: 'buy' | 'sell', shares: number, price: number) => {
    if (type === 'buy') {
      buyStock(stockId, shares, price);
    } else {
      sellStock(stockId, shares, price);
    }
  };

  return (
    <>
      <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow border border-gray-200 dark:border-gray-700">
        <Link href={`/stocks/${stock.id}`}>
          <div className="flex justify-between items-start mb-2">
            <div className="flex-1">
              <h3 className="font-semibold text-lg text-gray-900 dark:text-white">
                {stock.symbol}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 truncate max-w-[200px]">
                {stock.name}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={handleWatchlistToggle}
                className={`p-1.5 rounded-lg transition-all ${
                  inWatchlist
                    ? 'text-red-500 bg-red-50 dark:bg-red-900/20 hover:bg-red-100 dark:hover:bg-red-900/30'
                    : 'text-gray-400 hover:text-red-500 hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
                aria-label={inWatchlist ? 'Remove from watchlist' : 'Add to watchlist'}
              >
                <Heart className={`w-4 h-4 ${inWatchlist ? 'fill-current' : ''}`} />
              </button>
              {isPositive ? (
                <TrendingUp className="w-5 h-5 text-green-500" />
              ) : (
                <TrendingDown className="w-5 h-5 text-red-500" />
              )}
            </div>
          </div>
        </Link>
        <div className="mt-4">
          <div className="flex justify-between items-baseline mb-1">
            <span className="text-2xl font-bold text-gray-900 dark:text-white">
              ${stock.price.toFixed(2)}
            </span>
            <span
              className={`text-sm font-medium ${
                isPositive ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
              }`}
            >
              {isPositive ? '+' : ''}
              {stock.change.toFixed(2)} ({isPositive ? '+' : ''}
              {stock.changePercent.toFixed(2)}%)
            </span>
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-500">
            Vol: {(stock.volume / 1000000).toFixed(2)}M
          </p>
          {currentHolding && (
            <p className="text-xs text-blue-600 dark:text-blue-400 mt-1">
              You own {currentHolding.shares} shares
            </p>
          )}
        </div>
        {showActions && (
          <div className="mt-4 flex gap-2">
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setBuyModalOpen(true);
              }}
              className="group flex-1 px-4 py-2.5 bg-gradient-to-r from-green-500 to-emerald-600 text-white text-sm rounded-xl hover:from-green-600 hover:to-emerald-700 transition-all duration-200 font-semibold shadow-md hover:shadow-lg hover:shadow-green-500/50 transform hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2"
            >
              <ArrowUpCircle className="w-4 h-4 group-hover:scale-110 transition-transform" />
              <span>Buy</span>
            </button>
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setSellModalOpen(true);
              }}
              disabled={!currentHolding}
              className={`group flex-1 px-4 py-2.5 text-sm rounded-xl transition-all duration-200 font-semibold flex items-center justify-center gap-2 ${
                currentHolding
                  ? 'bg-gradient-to-r from-red-500 to-rose-600 text-white hover:from-red-600 hover:to-rose-700 shadow-md hover:shadow-lg hover:shadow-red-500/50 transform hover:-translate-y-0.5 active:translate-y-0'
                  : 'bg-gray-200 dark:bg-gray-700 text-gray-400 dark:text-gray-500 cursor-not-allowed opacity-60'
              }`}
            >
              <ArrowDownCircle className={`w-4 h-4 ${currentHolding ? 'group-hover:scale-110 transition-transform' : ''}`} />
              <span>Sell</span>
            </button>
          </div>
        )}
      </div>

      <BuySellModal
        isOpen={buyModalOpen}
        onClose={() => setBuyModalOpen(false)}
        stock={stock}
        type="buy"
        onTransaction={handleTransaction}
      />

      <BuySellModal
        isOpen={sellModalOpen}
        onClose={() => setSellModalOpen(false)}
        stock={stock}
        type="sell"
        currentHolding={currentHolding}
        onTransaction={handleTransaction}
      />
    </>
  );
}
