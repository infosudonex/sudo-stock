'use client';

import { useState } from 'react';
import { ipos } from '@/lib/data';
import IPOCard from '@/components/IPOCard';
import { Rocket, Calendar, TrendingUp } from 'lucide-react';
import Link from 'next/link';

export default function IPOsPage() {
  const [filter, setFilter] = useState<'all' | 'upcoming' | 'priced' | 'listed'>('all');

  const filteredIPOs = ipos.filter((ipo) => {
    if (filter === 'all') return true;
    return ipo.status === filter;
  });

  const upcomingCount = ipos.filter((ipo) => ipo.status === 'upcoming').length;
  const pricedCount = ipos.filter((ipo) => ipo.status === 'priced').length;
  const listedCount = ipos.filter((ipo) => ipo.status === 'listed').length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 pt-20 lg:pt-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-3 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl">
            <Rocket className="w-8 h-8 text-white" />
          </div>
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Initial Public Offerings
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1">
              Discover upcoming IPOs and investment opportunities
            </p>
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="mb-6 flex gap-2 overflow-x-auto pb-2">
        <button
          onClick={() => setFilter('all')}
          className={`px-6 py-3 rounded-xl font-semibold text-sm whitespace-nowrap transition-all ${
            filter === 'all'
              ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg'
              : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700'
          }`}
        >
          All IPOs
          <span className="ml-2 px-2 py-0.5 bg-white/20 dark:bg-gray-700 rounded-full text-xs">
            {ipos.length}
          </span>
        </button>
        <button
          onClick={() => setFilter('upcoming')}
          className={`px-6 py-3 rounded-xl font-semibold text-sm whitespace-nowrap transition-all ${
            filter === 'upcoming'
              ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-lg'
              : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700'
          }`}
        >
          <Calendar className="w-4 h-4 inline mr-2" />
          Upcoming
          <span className="ml-2 px-2 py-0.5 bg-white/20 dark:bg-gray-700 rounded-full text-xs">
            {upcomingCount}
          </span>
        </button>
        <button
          onClick={() => setFilter('priced')}
          className={`px-6 py-3 rounded-xl font-semibold text-sm whitespace-nowrap transition-all ${
            filter === 'priced'
              ? 'bg-gradient-to-r from-green-600 to-emerald-600 text-white shadow-lg'
              : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700'
          }`}
        >
          Priced
          <span className="ml-2 px-2 py-0.5 bg-white/20 dark:bg-gray-700 rounded-full text-xs">
            {pricedCount}
          </span>
        </button>
        <button
          onClick={() => setFilter('listed')}
          className={`px-6 py-3 rounded-xl font-semibold text-sm whitespace-nowrap transition-all ${
            filter === 'listed'
              ? 'bg-gradient-to-r from-gray-600 to-slate-600 text-white shadow-lg'
              : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700'
          }`}
        >
          Listed
          <span className="ml-2 px-2 py-0.5 bg-white/20 dark:bg-gray-700 rounded-full text-xs">
            {listedCount}
          </span>
        </button>
      </div>

      {/* IPO Grid */}
      {filteredIPOs.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredIPOs.map((ipo) => (
            <Link key={ipo.id} href={`/ipos/${ipo.id}`}>
              <div className="h-full">
                <IPOCard ipo={ipo} />
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <div className="w-20 h-20 mx-auto mb-4 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center">
            <Rocket className="w-10 h-10 text-gray-400" />
          </div>
          <p className="text-gray-600 dark:text-gray-400 text-lg font-medium">
            No IPOs found in this category
          </p>
        </div>
      )}
    </div>
  );
}


