'use client';

import { useState, useMemo } from 'react';
import { useAppStore } from '@/lib/store';
import StockCard from '@/components/StockCard';
import StockListView from '@/components/StockListView';
import StockTabs from '@/components/StockTabs';
import { Search, Grid3x3, List } from 'lucide-react';

export default function StocksPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('list');
  const [activeTab, setActiveTab] = useState<'all' | 'holdings' | 'watchlist'>('all');
  const { stocks, portfolio, watchlist } = useAppStore();

  // Filter stocks based on active tab
  const tabFilteredStocks = useMemo(() => {
    switch (activeTab) {
      case 'holdings':
        return stocks.filter((stock) =>
          portfolio.holdings.some((holding) => holding.stockId === stock.id)
        );
      case 'watchlist':
        return stocks.filter((stock) => watchlist.includes(stock.id));
      default:
        return stocks;
    }
  }, [activeTab, stocks, portfolio.holdings, watchlist]);

  // Apply search filter
  const filteredStocks = tabFilteredStocks.filter(
    (stock) =>
      stock.symbol.toLowerCase().includes(searchQuery.toLowerCase()) ||
      stock.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 pt-20 lg:pt-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Stocks
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Explore and track your favorite stocks
        </p>
      </div>

      {/* Tabs */}
      <StockTabs activeTab={activeTab} onTabChange={(tab) => setActiveTab(tab as typeof activeTab)} />

      {/* Search Bar and View Toggle */}
      <div className="mb-6 flex flex-col sm:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search stocks by symbol or name..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setViewMode('grid')}
            className={`px-4 py-3 rounded-lg border transition-colors ${
              viewMode === 'grid'
                ? 'bg-blue-600 text-white border-blue-600'
                : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-gray-300 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700'
            }`}
            aria-label="Grid view"
          >
            <Grid3x3 className="w-5 h-5" />
          </button>
          <button
            onClick={() => setViewMode('list')}
            className={`px-4 py-3 rounded-lg border transition-colors ${
              viewMode === 'list'
                ? 'bg-blue-600 text-white border-blue-600'
                : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-gray-300 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700'
            }`}
            aria-label="List view"
          >
            <List className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Stocks Display */}
      {filteredStocks.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-600 dark:text-gray-400">
            {searchQuery
              ? `No stocks found matching "${searchQuery}"`
              : activeTab === 'holdings'
              ? 'You don\'t have any holdings yet. Start investing!'
              : activeTab === 'watchlist'
              ? 'Your watchlist is empty. Add stocks to track them!'
              : 'No stocks available'}
          </p>
        </div>
      ) : viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredStocks.map((stock) => (
            <StockCard key={stock.id} stock={stock} showActions={true} />
          ))}
        </div>
      ) : (
        <StockListView stocks={filteredStocks} />
      )}
    </div>
  );
}

