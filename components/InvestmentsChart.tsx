import React from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';

const data = [
  { name: 'Jan', value: 4000 },
  { name: 'Fev', value: 4500 },
  { name: 'Mar', value: 4200 },
  { name: 'Abr', value: 5100 },
  { name: 'Mai', value: 5600 },
  { name: 'Jun', value: 6200 },
  { name: 'Jul', value: 8540 },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-graphite p-4 border border-gold-500/20 rounded-none shadow-2xl">
        <p className="text-gray-400 text-[10px] uppercase tracking-widest mb-1">{label}</p>
        <p className="text-gold-500 font-display font-bold text-lg">
          R$ {payload[0].value.toLocaleString()}
        </p>
      </div>
    );
  }
  return null;
};

const InvestmentsChart: React.FC = () => {
  return (
    <div className="w-full h-48">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={data}
          margin={{
            top: 5,
            right: 0,
            left: -20,
            bottom: 0,
          }}
        >
          <defs>
            <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#D4AF37" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="#D4AF37" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} strokeOpacity={0.3} />
          <XAxis 
            dataKey="name" 
            tick={{fill: '#666', fontSize: 10, fontFamily: 'Urbanist'}} 
            axisLine={false}
            tickLine={false}
          />
          <YAxis 
            tick={{fill: '#666', fontSize: 10, fontFamily: 'Urbanist'}} 
            axisLine={false}
            tickLine={false}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#D4AF37', strokeWidth: 0.5, strokeDasharray: '5 5' }} />
          <Area 
            type="monotone" 
            dataKey="value" 
            stroke="#D4AF37" 
            strokeWidth={2}
            fillOpacity={1} 
            fill="url(#colorValue)" 
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default InvestmentsChart;