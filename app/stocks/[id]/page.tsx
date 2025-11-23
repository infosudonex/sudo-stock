'use client';

import { useState } from 'react';
import { useAppStore } from '@/lib/store';
import { notFound } from 'next/navigation';
import { TrendingUp, TrendingDown, ArrowLeft, ArrowUpCircle, ArrowDownCircle, Heart } from 'lucide-react';
import Link from 'next/link';
import BuySellModal from '@/components/BuySellModal';

interface StockDetailPageProps {
  params: {
    id: string;
  };
}

export default function StockDetailPage({ params }: StockDetailPageProps) {
  const { stocks, getHolding, buyStock, sellStock, isInWatchlist, addToWatchlist, removeFromWatchlist } = useAppStore();
  const [buyModalOpen, setBuyModalOpen] = useState(false);
  const [sellModalOpen, setSellModalOpen] = useState(false);

  const stock = stocks.find((s) => s.id === params.id);
  const currentHolding = getHolding(params.id);
  const inWatchlist = stock ? isInWatchlist(stock.id) : false;

  const handleWatchlistToggle = () => {
    if (!stock) return;
    if (inWatchlist) {
      removeFromWatchlist(stock.id);
    } else {
      addToWatchlist(stock.id);
    }
  };

  if (!stock) {
    notFound();
  }

  const isPositive = stock.change >= 0;

  const handleTransaction = (stockId: string, type: 'buy' | 'sell', shares: number, price: number) => {
    if (type === 'buy') {
      buyStock(stockId, shares, price);
    } else {
      sellStock(stockId, shares, price);
    }
  };

  return (
    <>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 pt-20 lg:pt-6">
        <Link
          href="/stocks"
          className="inline-flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Stocks
        </Link>

        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700 mb-6">
          <div className="flex justify-between items-start mb-6">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                  {stock.symbol}
                </h1>
                <button
                  onClick={handleWatchlistToggle}
                  className={`p-2 rounded-lg transition-all ${
                    inWatchlist
                      ? 'text-red-500 bg-red-50 dark:bg-red-900/20 hover:bg-red-100 dark:hover:bg-red-900/30'
                      : 'text-gray-400 hover:text-red-500 hover:bg-gray-100 dark:hover:bg-gray-700'
                  }`}
                  aria-label={inWatchlist ? 'Remove from watchlist' : 'Add to watchlist'}
                >
                  <Heart className={`w-6 h-6 ${inWatchlist ? 'fill-current' : ''}`} />
                </button>
              </div>
              <p className="text-lg text-gray-600 dark:text-gray-400">{stock.name}</p>
            </div>
            {isPositive ? (
              <TrendingUp className="w-8 h-8 text-green-500" />
            ) : (
              <TrendingDown className="w-8 h-8 text-red-500" />
            )}
          </div>

          {currentHolding && (
            <div className="mb-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Your Holdings</p>
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-xl font-bold text-blue-600 dark:text-blue-400">
                    {currentHolding.shares} shares
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Avg Price: ${currentHolding.avgPrice.toFixed(2)}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-lg font-semibold text-gray-900 dark:text-white">
                    ${currentHolding.value.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </p>
                  <p
                    className={`text-sm font-medium ${
                      currentHolding.change >= 0
                        ? 'text-green-600 dark:text-green-400'
                        : 'text-red-600 dark:text-red-400'
                    }`}
                  >
                    {currentHolding.change >= 0 ? '+' : ''}
                    {currentHolding.change.toFixed(2)} ({currentHolding.change >= 0 ? '+' : ''}
                    {currentHolding.changePercent.toFixed(2)}%)
                  </p>
                </div>
              </div>
            </div>
          )}

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Current Price</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                ${stock.price.toFixed(2)}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Change</p>
              <p
                className={`text-2xl font-bold ${
                  isPositive ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
                }`}
              >
                {isPositive ? '+' : ''}
                {stock.change.toFixed(2)} ({isPositive ? '+' : ''}
                {stock.changePercent.toFixed(2)}%)
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Volume</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {(stock.volume / 1000000).toFixed(2)}M
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Market Cap</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                ${(stock.marketCap / 1000000000).toFixed(2)}B
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-6 border-t border-gray-200 dark:border-gray-700">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Open</p>
              <p className="text-lg font-semibold text-gray-900 dark:text-white">
                ${stock.open.toFixed(2)}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">High</p>
              <p className="text-lg font-semibold text-green-600 dark:text-green-400">
                ${stock.high.toFixed(2)}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Low</p>
              <p className="text-lg font-semibold text-red-600 dark:text-red-400">
                ${stock.low.toFixed(2)}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Previous Close</p>
              <p className="text-lg font-semibold text-gray-900 dark:text-white">
                ${stock.previousClose.toFixed(2)}
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <button
            onClick={() => setBuyModalOpen(true)}
            className="group w-full px-6 py-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-xl hover:from-green-600 hover:to-emerald-700 transition-all duration-200 font-semibold shadow-lg hover:shadow-xl hover:shadow-green-500/50 transform hover:-translate-y-1 active:translate-y-0 flex items-center justify-center gap-3 text-lg"
          >
            <ArrowUpCircle className="w-6 h-6 group-hover:scale-110 transition-transform" />
            <span>Buy Stock</span>
          </button>
          <button
            onClick={() => setSellModalOpen(true)}
            disabled={!currentHolding}
            className={`group w-full px-6 py-4 rounded-xl transition-all duration-200 font-semibold flex items-center justify-center gap-3 text-lg ${
              currentHolding
                ? 'bg-gradient-to-r from-red-500 to-rose-600 text-white hover:from-red-600 hover:to-rose-700 shadow-lg hover:shadow-xl hover:shadow-red-500/50 transform hover:-translate-y-1 active:translate-y-0'
                : 'bg-gray-200 dark:bg-gray-700 text-gray-400 dark:text-gray-500 cursor-not-allowed opacity-60'
            }`}
          >
            <ArrowDownCircle className={`w-6 h-6 ${currentHolding ? 'group-hover:scale-110 transition-transform' : ''}`} />
            <span>Sell Stock</span>
          </button>
        </div>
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
