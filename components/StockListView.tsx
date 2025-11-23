'use client';

import { useState } from 'react';
import { Stock } from '@/lib/data';
import { TrendingUp, TrendingDown, ArrowUpCircle, ArrowDownCircle, Heart } from 'lucide-react';
import Link from 'next/link';
import BuySellModal from './BuySellModal';
import { useAppStore } from '@/lib/store';

interface StockListViewProps {
  stocks: Stock[];
}

export default function StockListView({ stocks }: StockListViewProps) {
  const { getHolding, buyStock, sellStock, isInWatchlist, addToWatchlist, removeFromWatchlist } = useAppStore();
  const [buyModalOpen, setBuyModalOpen] = useState(false);
  const [sellModalOpen, setSellModalOpen] = useState(false);
  const [selectedStock, setSelectedStock] = useState<Stock | null>(null);

  const handleWatchlistToggle = (stockId: string) => {
    if (isInWatchlist(stockId)) {
      removeFromWatchlist(stockId);
    } else {
      addToWatchlist(stockId);
    }
  };

  const handleTransaction = (stockId: string, type: 'buy' | 'sell', shares: number, price: number) => {
    if (type === 'buy') {
      buyStock(stockId, shares, price);
    } else {
      sellStock(stockId, shares, price);
    }
  };

  const openBuyModal = (stock: Stock) => {
    setSelectedStock(stock);
    setBuyModalOpen(true);
  };

  const openSellModal = (stock: Stock) => {
    setSelectedStock(stock);
    setSellModalOpen(true);
  };

  return (
    <>
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-700">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Symbol
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Name
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Price
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Change
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Change %
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Volume
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Holdings
                </th>
                <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
              {stocks.map((stock) => {
                const isPositive = stock.change >= 0;
                const currentHolding = getHolding(stock.id);
                return (
                  <tr
                    key={stock.id}
                    className="hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                  >
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleWatchlistToggle(stock.id)}
                          className={`p-1 rounded transition-all ${
                            isInWatchlist(stock.id)
                              ? 'text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20'
                              : 'text-gray-400 hover:text-red-500 hover:bg-gray-100 dark:hover:bg-gray-700'
                          }`}
                          aria-label={isInWatchlist(stock.id) ? 'Remove from watchlist' : 'Add to watchlist'}
                        >
                          <Heart className={`w-4 h-4 ${isInWatchlist(stock.id) ? 'fill-current' : ''}`} />
                        </button>
                        <Link
                          href={`/stocks/${stock.id}`}
                          className="flex items-center gap-2 group"
                        >
                          {isPositive ? (
                            <TrendingUp className="w-4 h-4 text-green-500" />
                          ) : (
                            <TrendingDown className="w-4 h-4 text-red-500" />
                          )}
                          <span className="font-semibold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400">
                            {stock.symbol}
                          </span>
                        </Link>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <Link
                        href={`/stocks/${stock.id}`}
                        className="text-sm text-gray-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400"
                      >
                        {stock.name}
                      </Link>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right">
                      <span className="text-sm font-semibold text-gray-900 dark:text-white">
                        ${stock.price.toFixed(2)}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right">
                      <span
                        className={`text-sm font-medium ${
                          isPositive
                            ? 'text-green-600 dark:text-green-400'
                            : 'text-red-600 dark:text-red-400'
                        }`}
                      >
                        {isPositive ? '+' : ''}
                        {stock.change.toFixed(2)}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right">
                      <span
                        className={`text-sm font-medium ${
                          isPositive
                            ? 'text-green-600 dark:text-green-400'
                            : 'text-red-600 dark:text-red-400'
                        }`}
                      >
                        {isPositive ? '+' : ''}
                        {stock.changePercent.toFixed(2)}%
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right">
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        {(stock.volume / 1000000).toFixed(2)}M
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right">
                      {currentHolding ? (
                        <span className="text-sm font-medium text-blue-600 dark:text-blue-400">
                          {currentHolding.shares} shares
                        </span>
                      ) : (
                        <span className="text-sm text-gray-400 dark:text-gray-500">—</span>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          onClick={() => openBuyModal(stock)}
                          className="group px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white text-xs rounded-lg hover:from-green-600 hover:to-emerald-700 transition-all duration-200 font-semibold shadow-md hover:shadow-lg hover:shadow-green-500/50 transform hover:-translate-y-0.5 active:translate-y-0 flex items-center gap-1.5"
                        >
                          <ArrowUpCircle className="w-3.5 h-3.5 group-hover:scale-110 transition-transform" />
                          <span>Buy</span>
                        </button>
                        <button
                          onClick={() => openSellModal(stock)}
                          disabled={!currentHolding}
                          className={`group px-4 py-2 text-xs rounded-lg transition-all duration-200 font-semibold flex items-center gap-1.5 ${
                            currentHolding
                              ? 'bg-gradient-to-r from-red-500 to-rose-600 text-white hover:from-red-600 hover:to-rose-700 shadow-md hover:shadow-lg hover:shadow-red-500/50 transform hover:-translate-y-0.5 active:translate-y-0'
                              : 'bg-gray-200 dark:bg-gray-700 text-gray-400 dark:text-gray-500 cursor-not-allowed opacity-60'
                          }`}
                        >
                          <ArrowDownCircle className={`w-3.5 h-3.5 ${currentHolding ? 'group-hover:scale-110 transition-transform' : ''}`} />
                          <span>Sell</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {selectedStock && (
        <>
          <BuySellModal
            isOpen={buyModalOpen}
            onClose={() => {
              setBuyModalOpen(false);
              setSelectedStock(null);
            }}
            stock={selectedStock}
            type="buy"
            onTransaction={handleTransaction}
          />

          <BuySellModal
            isOpen={sellModalOpen}
            onClose={() => {
              setSellModalOpen(false);
              setSelectedStock(null);
            }}
            stock={selectedStock}
            type="sell"
            currentHolding={getHolding(selectedStock.id)}
            onTransaction={handleTransaction}
          />
        </>
      )}
    </>
  );
}

