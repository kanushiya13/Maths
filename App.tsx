
import React, { useState } from 'react';
import { SHAPES, PRACTICE_QUESTIONS } from './constants';
import { ShapeCategory, ShapeConfig } from './types';
import Sidebar from './components/Sidebar';
import Visualizer from './components/Visualizer';
import Explanation from './components/Explanation';
import PracticeZone from './components/PracticeZone';
import RealLifeApps from './components/RealLifeApps';
import { BookOpen, Shapes, Pencil, Home, Info } from 'lucide-react';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'visualize' | 'learn' | 'practice' | 'apps'>('visualize');
  const [selectedShapeId, setSelectedShapeId] = useState<string>(SHAPES[0].id);

  const selectedShape = SHAPES.find(s => s.id === selectedShapeId) || SHAPES[0];

  const renderContent = () => {
    switch (activeTab) {
      case 'visualize':
        return (
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 p-4 md:p-6 animate-fadeIn">
            <div className="lg:col-span-1">
              <Sidebar 
                shapes={SHAPES} 
                selectedId={selectedShapeId} 
                onSelect={setSelectedShapeId} 
              />
            </div>
            <div className="lg:col-span-3">
              <Visualizer shape={selectedShape} />
            </div>
          </div>
        );
      case 'learn':
        return <Explanation />;
      case 'practice':
        return <PracticeZone questions={PRACTICE_QUESTIONS} />;
      case 'apps':
        return <RealLifeApps />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-indigo-600 rounded-lg text-white">
              <Shapes size={24} />
            </div>
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-600 hidden sm:block">
              ShapeMaster
            </h1>
          </div>
          
          <nav className="flex items-center gap-1 sm:gap-4 overflow-x-auto">
            <button 
              onClick={() => setActiveTab('visualize')}
              className={`flex items-center gap-2 px-3 py-2 rounded-full text-sm font-semibold transition-all ${activeTab === 'visualize' ? 'bg-indigo-100 text-indigo-700' : 'text-slate-600 hover:bg-slate-100'}`}
            >
              <Shapes size={18} />
              <span className="hidden sm:inline">Visualizer</span>
            </button>
            <button 
              onClick={() => setActiveTab('learn')}
              className={`flex items-center gap-2 px-3 py-2 rounded-full text-sm font-semibold transition-all ${activeTab === 'learn' ? 'bg-indigo-100 text-indigo-700' : 'text-slate-600 hover:bg-slate-100'}`}
            >
              <BookOpen size={18} />
              <span className="hidden sm:inline">Learn</span>
            </button>
            <button 
              onClick={() => setActiveTab('practice')}
              className={`flex items-center gap-2 px-3 py-2 rounded-full text-sm font-semibold transition-all ${activeTab === 'practice' ? 'bg-indigo-100 text-indigo-700' : 'text-slate-600 hover:bg-slate-100'}`}
            >
              <Pencil size={18} />
              <span className="hidden sm:inline">Practice</span>
            </button>
            <button 
              onClick={() => setActiveTab('apps')}
              className={`flex items-center gap-2 px-3 py-2 rounded-full text-sm font-semibold transition-all ${activeTab === 'apps' ? 'bg-indigo-100 text-indigo-700' : 'text-slate-600 hover:bg-slate-100'}`}
            >
              <Info size={18} />
              <span className="hidden sm:inline">Real Life</span>
            </button>
          </nav>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 w-full max-w-7xl mx-auto">
        {renderContent()}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-6 text-center">
        <p className="text-slate-500 text-sm">
          Designed for students in Grades 6-10. Making math visual and fun!
        </p>
      </footer>
    </div>
  );
};

export default App;
