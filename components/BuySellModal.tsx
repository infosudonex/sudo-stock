'use client';

import { useState, useEffect } from 'react';
import { X, TrendingUp, TrendingDown, DollarSign, ArrowUpCircle, ArrowDownCircle } from 'lucide-react';
import { Stock, Holding } from '@/lib/data';

interface BuySellModalProps {
  isOpen: boolean;
  onClose: () => void;
  stock: Stock | null;
  type: 'buy' | 'sell';
  currentHolding?: Holding | null;
  onTransaction: (stockId: string, type: 'buy' | 'sell', shares: number, price: number) => void;
}

export default function BuySellModal({
  isOpen,
  onClose,
  stock,
  type,
  currentHolding,
  onTransaction,
}: BuySellModalProps) {
  const [shares, setShares] = useState('');
  const [orderType, setOrderType] = useState<'market' | 'limit'>('market');
  const [limitPrice, setLimitPrice] = useState('');

  useEffect(() => {
    if (isOpen) {
      setShares('');
      setLimitPrice('');
      setOrderType('market');
    }
  }, [isOpen]);

  if (!isOpen || !stock) return null;

  const sharesNum = parseFloat(shares) || 0;
  const totalCost = sharesNum * stock.price;
  const canSell = currentHolding && sharesNum > 0 && sharesNum <= currentHolding.shares;
  const canBuy = sharesNum > 0 && totalCost > 0;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (type === 'buy' && canBuy) {
      onTransaction(stock.id, 'buy', sharesNum, stock.price);
      onClose();
    } else if (type === 'sell' && canSell) {
      onTransaction(stock.id, 'sell', sharesNum, stock.price);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-3">
            {type === 'buy' ? (
              <TrendingUp className="w-6 h-6 text-green-500" />
            ) : (
              <TrendingDown className="w-6 h-6 text-red-500" />
            )}
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              {type === 'buy' ? 'Buy' : 'Sell'} {stock.symbol}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Stock Name</p>
            <p className="text-lg font-semibold text-gray-900 dark:text-white">{stock.name}</p>
          </div>

          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Current Price</p>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">
              ${stock.price.toFixed(2)}
            </p>
          </div>

          {type === 'sell' && currentHolding && (
            <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Available Shares</p>
              <p className="text-xl font-bold text-blue-600 dark:text-blue-400">
                {currentHolding.shares} shares
              </p>
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Number of Shares
            </label>
            <input
              type="number"
              min="1"
              step="1"
              value={shares}
              onChange={(e) => setShares(e.target.value)}
              placeholder="Enter number of shares"
              className="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
            {type === 'sell' && currentHolding && sharesNum > currentHolding.shares && (
              <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                You only have {currentHolding.shares} shares available
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Order Type
            </label>
            <div className="flex gap-4">
              <label className="flex items-center">
                <input
                  type="radio"
                  value="market"
                  checked={orderType === 'market'}
                  onChange={(e) => setOrderType(e.target.value as 'market' | 'limit')}
                  className="mr-2"
                />
                <span className="text-gray-700 dark:text-gray-300">Market</span>
              </label>
              <label className="flex items-center">
                <input
                  type="radio"
                  value="limit"
                  checked={orderType === 'limit'}
                  onChange={(e) => setOrderType(e.target.value as 'market' | 'limit')}
                  className="mr-2"
                />
                <span className="text-gray-700 dark:text-gray-300">Limit</span>
              </label>
            </div>
          </div>

          {orderType === 'limit' && (
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Limit Price
              </label>
              <input
                type="number"
                step="0.01"
                value={limitPrice}
                onChange={(e) => setLimitPrice(e.target.value)}
                placeholder="Enter limit price"
                className="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          )}

          <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg space-y-2">
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">Shares</span>
              <span className="font-medium text-gray-900 dark:text-white">
                {sharesNum || 0}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">Price per Share</span>
              <span className="font-medium text-gray-900 dark:text-white">
                ${stock.price.toFixed(2)}
              </span>
            </div>
            <div className="border-t border-gray-200 dark:border-gray-600 pt-2 flex justify-between">
              <span className="font-semibold text-gray-900 dark:text-white">Total</span>
              <span className="font-bold text-lg text-gray-900 dark:text-white">
                ${totalCost.toFixed(2)}
              </span>
            </div>
          </div>

          <div className="flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-3 border-2 border-gray-300 dark:border-gray-600 rounded-xl text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 hover:border-gray-400 dark:hover:border-gray-500 transition-all duration-200 font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={type === 'buy' ? !canBuy : !canSell}
              className={`group flex-1 px-4 py-3 rounded-xl text-white font-semibold transition-all duration-200 flex items-center justify-center gap-2 ${
                type === 'buy'
                  ? 'bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 shadow-lg hover:shadow-xl hover:shadow-green-500/50 transform hover:-translate-y-0.5 active:translate-y-0 disabled:from-gray-400 disabled:to-gray-500 disabled:cursor-not-allowed disabled:shadow-none disabled:transform-none'
                  : 'bg-gradient-to-r from-red-500 to-rose-600 hover:from-red-600 hover:to-rose-700 shadow-lg hover:shadow-xl hover:shadow-red-500/50 transform hover:-translate-y-0.5 active:translate-y-0 disabled:from-gray-400 disabled:to-gray-500 disabled:cursor-not-allowed disabled:shadow-none disabled:transform-none'
              }`}
            >
              {type === 'buy' ? (
                <>
                  <ArrowUpCircle className="w-5 h-5 group-hover:scale-110 transition-transform" />
                  <span>Buy Stock</span>
                </>
              ) : (
                <>
                  <ArrowDownCircle className="w-5 h-5 group-hover:scale-110 transition-transform" />
                  <span>Sell Stock</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

