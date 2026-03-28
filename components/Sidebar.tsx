
import React from 'react';
import { ShapeConfig, ShapeCategory } from '../types';

interface SidebarProps {
  shapes: ShapeConfig[];
  selectedId: string;
  onSelect: (id: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ shapes, selectedId, onSelect }) => {
  const categories = [ShapeCategory.TWO_D, ShapeCategory.THREE_D];

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden h-fit sticky top-24">
      <div className="p-4 bg-slate-50 border-b border-slate-200">
        <h2 className="font-bold text-slate-800">Select a Shape</h2>
      </div>
      <div className="p-2 space-y-4 max-h-[70vh] overflow-y-auto">
        {categories.map((cat) => (
          <div key={cat}>
            <p className="px-3 text-xs font-bold text-indigo-500 uppercase tracking-wider mb-1">
              {cat}
            </p>
            <div className="space-y-1">
              {shapes
                .filter((s) => s.category === cat)
                .map((shape) => (
                  <button
                    key={shape.id}
                    onClick={() => onSelect(shape.id)}
                    className={`w-full text-left px-3 py-2.5 rounded-xl transition-all text-sm font-medium ${
                      selectedId === shape.id
                        ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200'
                        : 'text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    {shape.name}
                  </button>
                ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Sidebar;
