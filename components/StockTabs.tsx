'use client';

import { useState } from 'react';
import { useAppStore } from '@/lib/store';
import { Wallet, Heart, Grid3x3 } from 'lucide-react';

interface StockTabsProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export default function StockTabs({ activeTab, onTabChange }: StockTabsProps) {
  const { portfolio, watchlist } = useAppStore();

  const tabs = [
    {
      id: 'all',
      label: 'All Stocks',
      icon: Grid3x3,
      count: null,
    },
    {
      id: 'holdings',
      label: 'Holdings',
      icon: Wallet,
      count: portfolio.holdings.length,
    },
    {
      id: 'watchlist',
      label: 'Watchlist',
      icon: Heart,
      count: watchlist.length,
    },
  ];

  return (
    <div className="flex gap-2 mb-6 border-b border-gray-200 dark:border-gray-700 overflow-x-auto">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`flex items-center gap-2 px-4 py-3 font-medium text-sm whitespace-nowrap transition-colors relative ${
              isActive
                ? 'text-blue-600 dark:text-blue-400'
                : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
            }`}
          >
            <Icon className="w-4 h-4" />
            <span>{tab.label}</span>
            {tab.count !== null && (
              <span
                className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
                  isActive
                    ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400'
                }`}
              >
                {tab.count}
              </span>
            )}
            {isActive && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 dark:bg-blue-400"></div>
            )}
          </button>
        );
      })}
    </div>
  );
}


