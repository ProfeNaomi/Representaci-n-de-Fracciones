import { useState } from 'react';
import { motion } from 'motion/react';

export default function FractionOfNumber() {
  const [num, setNum] = useState<number | ''>(4);
  const [den, setDen] = useState<number | ''>(9);
  const [whole, setWhole] = useState<number | ''>(1800);

  const safeNum = typeof num === 'number' ? num : 0;
  const safeDen = typeof den === 'number' && den !== 0 ? den : 1;
  const safeWhole = typeof whole === 'number' ? whole : 0;

  const segmentValue = safeWhole / safeDen;
  const result = safeNum * segmentValue;

  // SVG dimensions
  const width = 1200;
  const height = 450;
  const padding = 80;
  const lineY = 280;
  const usableWidth = width - padding * 2;
  const segmentWidth = usableWidth / safeDen;
  const arcHeight = Math.min(120, segmentWidth * 0.8);

  return (
    <div className="flex-1 flex flex-col items-center justify-between w-full h-full gap-6">
      {/* Inputs */}
      <div className="flex items-center gap-8 text-6xl font-bold bg-white p-8 rounded-[2rem] shadow-xl border-4 border-blue-100">
        <div className="flex flex-col items-center">
          <input 
            type="number" 
            value={num} 
            onChange={e => setNum(e.target.value === '' ? '' : Math.max(0, parseInt(e.target.value)))} 
            className="w-32 text-center bg-blue-50 rounded-2xl outline-none focus:ring-4 ring-blue-400 text-blue-700" 
          />
          <div className="w-full h-3 bg-blue-900 my-3 rounded-full"></div>
          <input 
            type="number" 
            value={den} 
            onChange={e => setDen(e.target.value === '' ? '' : Math.max(1, parseInt(e.target.value)))} 
            className="w-32 text-center bg-blue-50 rounded-2xl outline-none focus:ring-4 ring-blue-400 text-blue-700" 
          />
        </div>
        <span className="text-slate-400 text-7xl">de</span>
        <input 
          type="number" 
          value={whole} 
          onChange={e => setWhole(e.target.value === '' ? '' : Math.max(0, parseInt(e.target.value)))} 
          className="w-64 text-center bg-blue-50 rounded-2xl outline-none focus:ring-4 ring-blue-400 py-4 text-blue-900" 
        />
      </div>

      {/* Visualization */}
      <div className="w-full flex-1 flex items-center justify-center bg-white rounded-[2rem] shadow-xl border-4 border-slate-100 p-4 min-h-[400px]">
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-full max-h-[50vh] drop-shadow-sm">
          {/* Main Line */}
          <line x1={padding} y1={lineY} x2={width - padding} y2={lineY} stroke="#1e293b" strokeWidth="10" strokeLinecap="round" />
          
          {/* Segments and Jumps */}
          {Array.from({ length: safeDen }).map((_, i) => {
            const x1 = padding + i * segmentWidth;
            const x2 = padding + (i + 1) * segmentWidth;
            const cx = (x1 + x2) / 2;
            const isJumped = i < safeNum;

            return (
              <g key={i}>
                {/* Tick mark */}
                <line x1={x1} y1={lineY - 20} x2={x1} y2={lineY + 20} stroke="#1e293b" strokeWidth="8" strokeLinecap="round" />
                
                {/* Segment Value */}
                <text x={cx} y={lineY + 50} textAnchor="middle" fontSize="28" fontWeight="bold" fill="#64748b">
                  {Number.isInteger(segmentValue) ? segmentValue : segmentValue.toFixed(1)}
                </text>

                {/* Jump Arc */}
                {isJumped && (
                  <motion.path
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ duration: 0.4, delay: i * 0.15, ease: "easeInOut" }}
                    d={`M ${x1} ${lineY} Q ${cx} ${lineY - arcHeight * 2} ${x2} ${lineY}`}
                    fill="none"
                    stroke="#3b82f6"
                    strokeWidth="10"
                    strokeLinecap="round"
                  />
                )}
              </g>
            );
          })}
          {/* Last tick */}
          <line x1={width - padding} y1={lineY - 20} x2={width - padding} y2={lineY + 20} stroke="#1e293b" strokeWidth="8" strokeLinecap="round" />
          
          {/* Start and End Labels */}
          <text x={padding} y={lineY + 100} textAnchor="middle" fontSize="42" fontWeight="900" fill="#0f172a">0</text>
          <text x={width - padding} y={lineY + 100} textAnchor="middle" fontSize="42" fontWeight="900" fill="#0f172a">{safeWhole}</text>

          {/* Result Marker */}
          {safeNum > 0 && (
            <motion.g
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: Math.min(safeNum, safeDen) * 0.15 + 0.2, type: "spring" }}
            >
              <circle cx={padding + Math.min(safeNum, safeDen) * segmentWidth} cy={lineY} r="16" fill="#ef4444" />
              <text x={padding + Math.min(safeNum, safeDen) * segmentWidth} y={lineY - arcHeight - 40} textAnchor="middle" fontSize="56" fontWeight="900" fill="#ef4444">
                {Number.isInteger(result) ? result : result.toFixed(1)}
              </text>
              <line 
                x1={padding + Math.min(safeNum, safeDen) * segmentWidth} 
                y1={lineY} 
                x2={padding + Math.min(safeNum, safeDen) * segmentWidth} 
                y2={lineY - arcHeight - 20} 
                stroke="#ef4444" 
                strokeWidth="6" 
                strokeDasharray="10 10" 
              />
            </motion.g>
          )}
        </svg>
      </div>

      {/* Equation */}
      <div className="text-7xl font-bold bg-white p-8 px-16 rounded-[2rem] shadow-xl border-4 border-red-100 flex items-center gap-8">
        <div className="flex flex-col items-center text-blue-700">
          <span>{safeNum}</span>
          <div className="w-full h-3 bg-blue-900 my-2 rounded-full"></div>
          <span>{safeDen}</span>
        </div>
        <span className="text-slate-400">×</span>
        <div className="flex flex-col items-center text-slate-700">
          <span>{safeWhole}</span>
          <div className="w-full h-3 bg-slate-900 my-2 rounded-full"></div>
          <span>1</span>
        </div>
        <span className="text-slate-400">=</span>
        <span className="text-red-600 text-8xl">{Number.isInteger(result) ? result : result.toFixed(1)}</span>
      </div>
    </div>
  );
}
