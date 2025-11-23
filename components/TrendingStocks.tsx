'use client';

import { useAppStore } from '@/lib/store';
import { TrendingUp, TrendingDown, Heart } from 'lucide-react';
import Link from 'next/link';

export default function TrendingStocks() {
  const { stocks, isInWatchlist, addToWatchlist, removeFromWatchlist } = useAppStore();

  const handleWatchlistToggle = (e: React.MouseEvent, stockId: string) => {
    e.preventDefault();
    e.stopPropagation();
    if (isInWatchlist(stockId)) {
      removeFromWatchlist(stockId);
    } else {
      addToWatchlist(stockId);
    }
  };

  // Get top 5 trending stocks (by change percent)
  const trendingStocks = [...stocks]
    .sort((a, b) => b.changePercent - a.changePercent)
    .slice(0, 5);

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-xl border border-gray-200 dark:border-gray-700 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-br from-green-100 to-emerald-100 dark:from-green-900/20 dark:to-emerald-900/20 rounded-full blur-2xl -mr-24 -mt-24"></div>
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl">
              <TrendingUp className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                Trending Stocks
              </h2>
              <p className="text-xs text-gray-500 dark:text-gray-400">Top performers</p>
            </div>
          </div>
          <Link
            href="/stocks"
            className="px-4 py-2 text-sm font-medium text-green-600 dark:text-green-400 hover:bg-green-50 dark:hover:bg-green-900/20 rounded-lg transition-colors"
          >
            View All →
          </Link>
        </div>
        <div className="space-y-3">
          {trendingStocks.map((stock, index) => {
            const isPositive = stock.change >= 0;
            const inWatchlist = isInWatchlist(stock.id);
            return (
              <div
                key={stock.id}
                className="group flex items-center justify-between p-4 bg-gradient-to-r from-gray-50 to-green-50/50 dark:from-gray-700 dark:to-green-900/20 rounded-xl border border-gray-200 dark:border-gray-600 hover:border-green-300 dark:hover:border-green-700 hover:shadow-md transition-all duration-200"
              >
                <Link
                  href={`/stocks/${stock.id}`}
                  className="flex items-center gap-3 flex-1"
                >
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center text-white text-sm font-bold shadow-md">
                    {index + 1}
                  </div>
                  <div>
                    <p className="font-bold text-gray-900 dark:text-white group-hover:text-green-600 dark:group-hover:text-green-400 transition-colors">
                      {stock.symbol}
                    </p>
                    <p className="text-xs text-gray-600 dark:text-gray-400 truncate max-w-[150px]">
                      {stock.name}
                    </p>
                  </div>
                </Link>
                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <p className="font-bold text-gray-900 dark:text-white">
                      ${stock.price.toFixed(2)}
                    </p>
                    <div className="flex items-center gap-1 justify-end">
                      {isPositive ? (
                        <TrendingUp className="w-3 h-3 text-green-500" />
                      ) : (
                        <TrendingDown className="w-3 h-3 text-red-500" />
                      )}
                      <span
                        className={`text-xs font-semibold ${
                          isPositive
                            ? 'text-green-600 dark:text-green-400'
                            : 'text-red-600 dark:text-red-400'
                        }`}
                      >
                        {isPositive ? '+' : ''}
                        {stock.changePercent.toFixed(2)}%
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={(e) => handleWatchlistToggle(e, stock.id)}
                    className={`p-2.5 rounded-xl transition-all ${
                      inWatchlist
                        ? 'text-red-500 bg-red-50 dark:bg-red-900/20 hover:bg-red-100 dark:hover:bg-red-900/30 shadow-sm'
                        : 'text-gray-400 hover:text-red-500 hover:bg-gray-100 dark:hover:bg-gray-600'
                    }`}
                    aria-label={inWatchlist ? 'Remove from watchlist' : 'Add to watchlist'}
                  >
                    <Heart className={`w-4 h-4 ${inWatchlist ? 'fill-current' : ''}`} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

