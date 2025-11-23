import { IPO } from '@/lib/data';
import { Calendar, TrendingUp, Building2 } from 'lucide-react';

interface IPOCardProps {
  ipo: IPO;
}

export default function IPOCard({ ipo }: IPOCardProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'upcoming':
        return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400';
      case 'priced':
        return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400';
      case 'listed':
        return 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-400';
      default:
        return 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-400';
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg p-5 shadow-sm hover:shadow-md transition-shadow border border-gray-200 dark:border-gray-700">
      <div className="flex justify-between items-start mb-3">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="font-bold text-lg text-gray-900 dark:text-white">
              {ipo.symbol}
            </h3>
            <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${getStatusColor(ipo.status)}`}>
              {ipo.status.charAt(0).toUpperCase() + ipo.status.slice(1)}
            </span>
          </div>
          <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            {ipo.companyName}
          </p>
          <div className="flex items-center gap-2 text-xs text-gray-600 dark:text-gray-400">
            <Building2 className="w-3 h-3" />
            <span>{ipo.industry}</span>
          </div>
        </div>
      </div>

      <div className="space-y-2 mb-4">
        <div className="flex justify-between items-center">
          <span className="text-xs text-gray-600 dark:text-gray-400">Expected Price</span>
          <span className="text-sm font-semibold text-gray-900 dark:text-white">
            ${ipo.expectedPrice.toFixed(2)}
          </span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-xs text-gray-600 dark:text-gray-400">Price Range</span>
          <span className="text-sm text-gray-700 dark:text-gray-300">
            ${ipo.priceRange.low.toFixed(2)} - ${ipo.priceRange.high.toFixed(2)}
          </span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-xs text-gray-600 dark:text-gray-400">IPO Date</span>
          <div className="flex items-center gap-1 text-sm text-gray-700 dark:text-gray-300">
            <Calendar className="w-3 h-3" />
            <span>{formatDate(ipo.date)}</span>
          </div>
        </div>
      </div>

      <p className="text-xs text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
        {ipo.description}
      </p>

      <div className="w-full px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg text-center transition-all duration-200 font-medium text-sm shadow-md">
        View Details
      </div>
    </div>
  );
}

