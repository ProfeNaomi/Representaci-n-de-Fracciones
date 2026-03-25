import { useState } from 'react';
import FractionOfNumber from './components/FractionOfNumber';
import FractionVisualizer from './components/FractionVisualizer';

export default function App() {
  const [activeTab, setActiveTab] = useState<'fractionOfNumber' | 'visualizer'>('fractionOfNumber');

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans flex flex-col">
      <header className="bg-white shadow-md p-6 flex justify-center gap-6 z-10">
        <button 
          onClick={() => setActiveTab('fractionOfNumber')}
          className={`px-10 py-5 text-3xl font-bold rounded-2xl transition-all ${activeTab === 'fractionOfNumber' ? 'bg-blue-600 text-white shadow-lg scale-105' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
        >
          Fracción de un Número
        </button>
        <button 
          onClick={() => setActiveTab('visualizer')}
          className={`px-10 py-5 text-3xl font-bold rounded-2xl transition-all ${activeTab === 'visualizer' ? 'bg-green-600 text-white shadow-lg scale-105' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
        >
          Visualizador de Fracciones
        </button>
      </header>
      <main className="flex-1 p-8 flex flex-col max-w-[1920px] mx-auto w-full">
        {activeTab === 'fractionOfNumber' ? <FractionOfNumber /> : <FractionVisualizer />}
      </main>
    </div>
  );
}
