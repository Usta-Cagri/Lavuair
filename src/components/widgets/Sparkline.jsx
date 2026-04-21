import React from 'react';
import { LineChart, Line, ResponsiveContainer } from 'recharts';

export default function Sparkline({ data, dataKey, color }) {
  // data should be an array of objects like [{ pm25: 10 }, { pm25: 12 }]
  
  if (!data || data.length === 0) {
    return <div className="h-full w-full flex items-center justify-center text-xs opacity-50">No data</div>;
  }

  return (
    <div className="w-full h-12 mt-4">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <Line
            type="monotone"
            dataKey={dataKey}
            stroke={color}
            strokeWidth={2}
            dot={false}
            isAnimationActive={true}
            animationDuration={300}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
