'use client';

import { ipos } from '@/lib/data';
import { notFound } from 'next/navigation';
import { ArrowLeft, Calendar, Building2, TrendingUp, DollarSign, Rocket, Clock } from 'lucide-react';
import Link from 'next/link';

interface IPODetailPageProps {
  params: {
    id: string;
  };
}

export default function IPODetailPage({ params }: IPODetailPageProps) {
  const ipo = ipos.find((i) => i.id === params.id);

  if (!ipo) {
    notFound();
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      weekday: 'long',
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'upcoming':
        return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400 border-blue-200 dark:border-blue-800';
      case 'priced':
        return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 border-green-200 dark:border-green-800';
      case 'listed':
        return 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-400 border-gray-200 dark:border-gray-600';
      default:
        return 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-400 border-gray-200 dark:border-gray-600';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'upcoming':
        return <Clock className="w-5 h-5" />;
      case 'priced':
        return <DollarSign className="w-5 h-5" />;
      case 'listed':
        return <TrendingUp className="w-5 h-5" />;
      default:
        return <Rocket className="w-5 h-5" />;
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 pt-20 lg:pt-6">
      <Link
        href="/ipos"
        className="inline-flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white mb-6 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to IPOs
      </Link>

      {/* Header Section */}
      <div className="bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl p-8 mb-6 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full -ml-24 -mb-24"></div>
        <div className="relative z-10">
          <div className="flex items-start justify-between mb-4">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <h1 className="text-4xl font-bold text-white">
                  {ipo.symbol}
                </h1>
                <span className={`px-4 py-2 rounded-xl font-semibold text-sm border-2 flex items-center gap-2 ${getStatusColor(ipo.status)}`}>
                  {getStatusIcon(ipo.status)}
                  {ipo.status.charAt(0).toUpperCase() + ipo.status.slice(1)}
                </span>
              </div>
              <p className="text-xl text-purple-100 mb-2">{ipo.companyName}</p>
              <div className="flex items-center gap-2 text-purple-100">
                <Building2 className="w-4 h-4" />
                <span className="text-sm">{ipo.industry}</span>
              </div>
            </div>
            <div className="p-4 bg-white/20 rounded-2xl backdrop-blur-sm">
              <Rocket className="w-8 h-8 text-white" />
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* Left Column - Details */}
        <div className="lg:col-span-2 space-y-6">
          {/* Company Description */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-xl border border-gray-200 dark:border-gray-700">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
              About the Company
            </h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              {ipo.description}
            </p>
          </div>

          {/* Key Information */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-xl border border-gray-200 dark:border-gray-700">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">
              Key Information
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">IPO Date</p>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-purple-500" />
                    <p className="font-semibold text-gray-900 dark:text-white">
                      {formatDate(ipo.date)}
                    </p>
                  </div>
                </div>
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Industry</p>
                  <div className="flex items-center gap-2">
                    <Building2 className="w-4 h-4 text-purple-500" />
                    <p className="font-semibold text-gray-900 dark:text-white">
                      {ipo.industry}
                    </p>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Status</p>
                  <p className="font-semibold text-gray-900 dark:text-white">
                    {ipo.status.charAt(0).toUpperCase() + ipo.status.slice(1)}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Ticker Symbol</p>
                  <p className="font-semibold text-gray-900 dark:text-white text-2xl">
                    {ipo.symbol}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Pricing */}
        <div className="space-y-6">
          {/* Pricing Card */}
          <div className="bg-gradient-to-br from-blue-500 to-cyan-600 rounded-2xl p-6 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
            <div className="relative z-10">
              <h3 className="text-lg font-semibold text-white mb-4">Pricing Information</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-blue-100 mb-1">Expected Price</p>
                  <p className="text-3xl font-bold text-white">
                    ${ipo.expectedPrice.toFixed(2)}
                  </p>
                </div>
                <div className="pt-4 border-t border-white/20">
                  <p className="text-sm text-blue-100 mb-2">Price Range</p>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs text-blue-200">Low</p>
                      <p className="text-lg font-semibold text-white">
                        ${ipo.priceRange.low.toFixed(2)}
                      </p>
                    </div>
                    <div className="text-blue-200">-</div>
                    <div>
                      <p className="text-xs text-blue-200">High</p>
                      <p className="text-lg font-semibold text-white">
                        ${ipo.priceRange.high.toFixed(2)}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Action Card */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-xl border border-gray-200 dark:border-gray-700">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Interested?
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
              Get notified when this IPO becomes available for investment.
            </p>
            <button className="w-full px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl hover:from-purple-700 hover:to-pink-700 transition-all duration-200 font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
              Notify Me
            </button>
            <button className="w-full mt-3 px-6 py-3 border-2 border-purple-600 text-purple-600 dark:text-purple-400 rounded-xl hover:bg-purple-50 dark:hover:bg-purple-900/20 transition-all duration-200 font-semibold">
              Add to Watchlist
            </button>
          </div>

          {/* Quick Stats */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-xl border border-gray-200 dark:border-gray-700">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Quick Stats
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600 dark:text-gray-400">Range Spread</span>
                <span className="font-semibold text-gray-900 dark:text-white">
                  ${(ipo.priceRange.high - ipo.priceRange.low).toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600 dark:text-gray-400">Midpoint</span>
                <span className="font-semibold text-gray-900 dark:text-white">
                  ${((ipo.priceRange.high + ipo.priceRange.low) / 2).toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600 dark:text-gray-400">Days Until IPO</span>
                <span className="font-semibold text-gray-900 dark:text-white">
                  {Math.ceil((new Date(ipo.date).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


