
import React from 'react';
import { Ruler, Maximize, Box, Database, Sparkles } from 'lucide-react';

const Explanation: React.FC = () => {
  const concepts = [
    {
      title: 'Perimeter',
      icon: <Ruler className="text-pink-500" />,
      def: 'The total distance around the edge of a flat shape.',
      example: 'Think of it as the length of a fence around a garden.',
      color: 'border-pink-200 bg-pink-50'
    },
    {
      title: 'Area',
      icon: <Maximize className="text-orange-500" />,
      def: 'The amount of space inside a flat (2D) shape.',
      example: 'Think of it as how much paint you need to cover a wall.',
      color: 'border-orange-200 bg-orange-50'
    },
    {
      title: 'Surface Area',
      icon: <Box className="text-purple-500" />,
      def: 'The total area of all the faces on a 3D object.',
      example: 'Think of it as the amount of wrapping paper needed to cover a gift box.',
      color: 'border-purple-200 bg-purple-50'
    },
    {
      title: 'Volume',
      icon: <Database className="text-blue-500" />,
      def: 'The amount of 3D space something takes up.',
      example: 'Think of it as how much water a bottle can hold.',
      color: 'border-blue-200 bg-blue-50'
    }
  ];

  return (
    <div className="p-4 md:p-6 space-y-8 max-w-4xl mx-auto animate-fadeIn">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-slate-800 flex items-center justify-center gap-2">
          <Sparkles className="text-indigo-600" /> Learning the Basics
        </h2>
        <p className="text-slate-500">Geometry is all about measuring the world around us!</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {concepts.map((c) => (
          <div key={c.title} className={`p-6 rounded-2xl border-2 ${c.color} shadow-sm transition-transform hover:scale-[1.02]`}>
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-white rounded-xl shadow-sm">
                {c.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-800">{c.title}</h3>
            </div>
            <p className="text-slate-700 font-medium leading-relaxed mb-4">
              {c.def}
            </p>
            <div className="bg-white/50 p-3 rounded-lg border border-white/60">
              <p className="text-sm text-slate-600 italic">
                <strong>Example:</strong> {c.example}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
        <h3 className="text-2xl font-bold text-slate-800">Unit Guide</h3>
        <p className="text-slate-600">We use different units depending on what we are measuring:</p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
            <p className="text-xs font-bold text-slate-400 uppercase mb-2">Distance</p>
            <p className="text-lg font-bold text-slate-800">cm, m, km</p>
            <p className="text-xs text-slate-500 mt-1">Length & Perimeter</p>
          </div>
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
            <p className="text-xs font-bold text-slate-400 uppercase mb-2">Area</p>
            <p className="text-lg font-bold text-slate-800">cm², m², km²</p>
            <p className="text-xs text-slate-500 mt-1">Squared units</p>
          </div>
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
            <p className="text-xs font-bold text-slate-400 uppercase mb-2">Volume</p>
            <p className="text-lg font-bold text-slate-800">cm³, m³, km³</p>
            <p className="text-xs text-slate-500 mt-1">Cubed units</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Explanation;
