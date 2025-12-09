import React from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts';

const data = [
  { date: 'May 19, 2021', campaigns: 54000, automations: 9000 },
  { date: 'May 20, 2021', campaigns: 23000, automations: 4000 },
  { date: 'May 21, 2021', campaigns: 39000, automations: 19000 },
  { date: 'May 22, 2021', campaigns: 14000, automations: 12000 },
  { date: 'May 23, 2021', campaigns: 31000, automations: 3000 },
];

const BarChartComponent = () => {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart
        data={data}
        margin={{ top: 30, right: 30, left: 20, bottom: 5 }}
      >
        {/* ✅ SVG Gradient Definitions */}
        <defs>
          <linearGradient id="colorCampaigns" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#7f00ff" stopOpacity={1} />
            <stop offset="100%" stopColor="#e100ff" stopOpacity={1} />
          </linearGradient>
          <linearGradient id="colorAutomations" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#d3e5ff" stopOpacity={1} />
            <stop offset="100%" stopColor="#b3c7ff" stopOpacity={1} />
          </linearGradient>
        </defs>

        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="date" />
        <YAxis />
        <Tooltip />
        <Legend verticalAlign="top" height={36} />
        <Bar dataKey="campaigns" fill="url(#colorCampaigns)" name="Campaigns" barSize={30} />
        <Bar dataKey="automations" fill="url(#colorAutomations)" name="Automations" barSize={30} />
      </BarChart>
    </ResponsiveContainer>
  );
};

export default BarChartComponent;
