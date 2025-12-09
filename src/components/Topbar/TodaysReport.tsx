/* import React from 'react';

interface StatItem {
  label: string;
  value: number;
  percent: number;
  color: string;
  bgClass: string;
}

const stats: StatItem[] = [
  {
    label: 'Opened email',
    value: 3536,
    percent: 32.4,
    color: '#22c55e', // green
    bgClass: 'bg-green-100 text-green-600',
  },
  {
    label: 'Clicked email',
    value: 1424,
    percent: 25.1,
    color: '#8b5cf6', // indigo
    bgClass: 'bg-indigo-100 text-indigo-600',
  },
  {
    label: 'Unsubscribed',
    value: 153,
    percent: 1.74,
    color: '#f59e0b', // yellow
    bgClass: 'bg-yellow-100 text-yellow-600',
  },
  {
    label: 'Bounced',
    value: 32,
    percent: 0.09,
    color: '#ef4444', // red
    bgClass: 'bg-red-100 text-red-600',
  },
];

interface CircularProgressProps {
  percent: number;
  color: string;
}

const CircularProgress: React.FC<CircularProgressProps> = ({ percent, color }) => {
  const radius = 18;
  const stroke = 3;
  const normalizedRadius = radius - stroke * 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const offset = circumference - (percent / 100) * circumference;

  return (
    <svg height="40" width="40">
      <circle
        stroke="#e5e7eb"
        fill="transparent"
        strokeWidth={stroke}
        r={normalizedRadius}
        cx="20"
        cy="20"
      />
      <circle
        stroke={color}
        fill="transparent"
        strokeWidth={stroke}
        strokeLinecap="round"
        strokeDasharray={`${circumference} ${circumference}`}
        strokeDashoffset={offset}
        r={normalizedRadius}
        cx="20"
        cy="20"
        style={{ transition: 'stroke-dashoffset 0.35s ease' }}
      />
    </svg>
  );
};

const TodaysReport: React.FC = () => {
  return (
    <div className="bg-white rounded-xl shadow p-6 w-full">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-lg font-semibold text-gray-800">Today’s Report</h2>
        <button className="text-sm text-gray-600 border rounded px-3 py-1 flex items-center gap-2 hover:bg-gray-50">
          <i className="fa fa-calendar" aria-hidden="true"></i>
          Date range
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {stats.map((stat, idx) => (
          <div key={idx} className="flex items-center space-x-4">
            <CircularProgress percent={stat.percent} color={stat.color} />
            <div>
              <div className="text-sm text-gray-500">{stat.label}</div>
              <div className="text-xl font-bold text-gray-900">{stat.value.toLocaleString()}</div>
              <div className={`text-xs font-semibold inline-block mt-1 px-2 py-1 rounded ${stat.bgClass}`}>
                {stat.percent}%
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TodaysReport;
 */