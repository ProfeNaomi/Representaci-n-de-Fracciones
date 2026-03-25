import { useState } from 'react';
import { motion } from 'motion/react';

export default function FractionVisualizer() {
  const [num, setNum] = useState<number | ''>(5);
  const [den, setDen] = useState<number | ''>(2);
  const [shape, setShape] = useState<'rect' | 'circle'>('rect');

  const safeNum = typeof num === 'number' ? num : 0;
  const safeDen = typeof den === 'number' && den !== 0 ? den : 1;

  const wholeShapes = Math.ceil(safeNum / safeDen) || 1;
  const maxShapesToShow = Math.max(wholeShapes, 2);

  return (
    <div className="flex-1 flex flex-col items-center w-full h-full gap-6">
      {/* Controls */}
      <div className="flex items-center justify-between w-full bg-white p-8 rounded-[2rem] shadow-xl border-4 border-green-100">
        <div className="flex items-center gap-8 text-6xl font-bold">
          <div className="flex flex-col items-center">
            <input 
              type="number" 
              value={num} 
              onChange={e => setNum(e.target.value === '' ? '' : Math.max(0, parseInt(e.target.value)))} 
              className="w-32 text-center bg-green-50 rounded-2xl outline-none focus:ring-4 ring-green-400 text-green-700" 
            />
            <div className="w-full h-3 bg-green-900 my-3 rounded-full"></div>
            <input 
              type="number" 
              value={den} 
              onChange={e => setDen(e.target.value === '' ? '' : Math.max(1, parseInt(e.target.value)))} 
              className="w-32 text-center bg-green-50 rounded-2xl outline-none focus:ring-4 ring-green-400 text-green-700" 
            />
          </div>
        </div>

        <div className="flex gap-6 bg-slate-100 p-2 rounded-2xl">
          <button 
            onClick={() => setShape('rect')}
            className={`px-10 py-5 text-4xl font-bold rounded-xl transition-all ${shape === 'rect' ? 'bg-green-500 text-white shadow-lg scale-105' : 'text-slate-600 hover:bg-slate-200'}`}
          >
            Rectángulos
          </button>
          <button 
            onClick={() => setShape('circle')}
            className={`px-10 py-5 text-4xl font-bold rounded-xl transition-all ${shape === 'circle' ? 'bg-green-500 text-white shadow-lg scale-105' : 'text-slate-600 hover:bg-slate-200'}`}
          >
            Círculos
          </button>
        </div>
      </div>

      {/* Shapes Visualization */}
      <div className="flex-1 w-full bg-white rounded-[2rem] shadow-xl border-4 border-slate-100 p-12 flex flex-wrap items-center justify-center gap-16 overflow-y-auto min-h-[300px]">
        {Array.from({ length: Math.max(wholeShapes, 1) }).map((_, shapeIdx) => {
          return (
            <div key={shapeIdx} className="relative drop-shadow-xl">
              {shape === 'rect' ? (
                <div className="flex border-8 border-slate-800 rounded-2xl overflow-hidden bg-white" style={{ width: '350px', height: '180px' }}>
                  {Array.from({ length: safeDen }).map((_, partIdx) => {
                    const globalIdx = shapeIdx * safeDen + partIdx;
                    const isFilled = globalIdx < safeNum;
                    return (
                      <motion.div 
                        key={partIdx}
                        initial={{ backgroundColor: '#ffffff' }}
                        animate={{ backgroundColor: isFilled ? '#22c55e' : '#ffffff' }}
                        transition={{ duration: 0.3 }}
                        className="flex-1 border-r-8 border-slate-800 last:border-r-0"
                      />
                    );
                  })}
                </div>
              ) : (
                <svg width="240" height="240" viewBox="0 0 240 240" className="overflow-visible bg-white rounded-full">
                  <circle cx="120" cy="120" r="110" fill="none" stroke="#1e293b" strokeWidth="10" />
                  {Array.from({ length: safeDen }).map((_, partIdx) => {
                    const globalIdx = shapeIdx * safeDen + partIdx;
                    const isFilled = globalIdx < safeNum;
                    
                    const startAngle = (partIdx / safeDen) * Math.PI * 2 - Math.PI / 2;
                    const endAngle = ((partIdx + 1) / safeDen) * Math.PI * 2 - Math.PI / 2;
                    
                    const x1 = 120 + 110 * Math.cos(startAngle);
                    const y1 = 120 + 110 * Math.sin(startAngle);
                    const x2 = 120 + 110 * Math.cos(endAngle);
                    const y2 = 120 + 110 * Math.sin(endAngle);
                    
                    const largeArcFlag = (endAngle - startAngle) > Math.PI ? 1 : 0;
                    
                    if (safeDen === 1) {
                       return <motion.circle key={partIdx} cx="120" cy="120" r="110" initial={{fill: '#ffffff'}} animate={{fill: isFilled ? '#22c55e' : '#ffffff'}} />
                    }

                    const pathData = `M 120 120 L ${x1} ${y1} A 110 110 0 ${largeArcFlag} 1 ${x2} ${y2} Z`;

                    return (
                      <motion.path 
                        key={partIdx}
                        d={pathData}
                        initial={{ fill: '#ffffff' }}
                        animate={{ fill: isFilled ? '#22c55e' : '#ffffff' }}
                        transition={{ duration: 0.3 }}
                        stroke="#1e293b"
                        strokeWidth="6"
                      />
                    );
                  })}
                </svg>
              )}
            </div>
          );
        })}
      </div>

      {/* Number Line Visualization */}
      <div className="w-full h-80 bg-white rounded-[2rem] shadow-xl border-4 border-slate-100 p-8 flex items-center justify-center">
        <NumberLine num={safeNum} den={safeDen} maxWhole={Math.max(wholeShapes + 1, 3)} />
      </div>
    </div>
  );
}

function NumberLine({ num, den, maxWhole }: { num: number, den: number, maxWhole: number }) {
  const width = 1600;
  const height = 250;
  const padding = 120;
  const lineY = 100;
  const usableWidth = width - padding * 2;
  const wholeSegmentWidth = usableWidth / maxWhole;
  const fractionSegmentWidth = wholeSegmentWidth / den;

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-full drop-shadow-md">
      {/* Main Line */}
      <line x1={padding} y1={lineY} x2={width - padding} y2={lineY} stroke="#1e293b" strokeWidth="10" strokeLinecap="round" />
      
      {/* Fractional Ticks */}
      {Array.from({ length: maxWhole * den + 1 }).map((_, i) => {
        const x = padding + i * fractionSegmentWidth;
        const isWhole = i % den === 0;
        const wholeNumber = i / den;
        
        return (
          <g key={`frac-${i}`}>
            <line 
              x1={x} 
              y1={lineY - (isWhole ? 25 : 15)} 
              x2={x} 
              y2={lineY + (isWhole ? 25 : 15)} 
              stroke="#1e293b" 
              strokeWidth={isWhole ? 8 : 4} 
              strokeLinecap="round" 
            />
            {/* Fractional Label */}
            {!isWhole && (
              <text x={x} y={lineY + 50} textAnchor="middle" fontSize="24" fill="#64748b" fontWeight="bold">
                {i}/{den}
              </text>
            )}
            {/* Whole Label */}
            {isWhole && (
              <text x={x} y={lineY + 60} textAnchor="middle" fontSize="42" fill="#0f172a" fontWeight="900">
                {wholeNumber}
              </text>
            )}
            {/* 0/2, 2/2 etc below whole numbers */}
            {isWhole && (
              <text x={x} y={lineY + 100} textAnchor="middle" fontSize="24" fill="#94a3b8" fontWeight="bold">
                {i}/{den}
              </text>
            )}
          </g>
        );
      })}

      {/* Target Marker */}
      <motion.g
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", bounce: 0.6 }}
      >
        <circle cx={padding + num * fractionSegmentWidth} cy={lineY} r="18" fill="#22c55e" />
        <path d={`M ${padding + num * fractionSegmentWidth} ${lineY - 18} L ${padding + num * fractionSegmentWidth - 15} ${lineY - 40} L ${padding + num * fractionSegmentWidth + 15} ${lineY - 40} Z`} fill="#22c55e" />
        <text x={padding + num * fractionSegmentWidth} y={lineY - 55} textAnchor="middle" fontSize="42" fill="#15803d" fontWeight="900">
          {num}/{den}
        </text>
      </motion.g>
    </svg>
  );
}
