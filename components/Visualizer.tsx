
import React, { useState, useMemo, useEffect } from 'react';
import { ShapeConfig } from '../types';
import ShapeRenderer from './ShapeRenderer';
import { Calculator, HelpCircle } from 'lucide-react';

interface VisualizerProps {
  shape: ShapeConfig;
}

const Visualizer: React.FC<VisualizerProps> = ({ shape }) => {
  const [values, setValues] = useState<Record<string, number>>({});

  useEffect(() => {
    const initialValues: Record<string, number> = {};
    shape.dimensions.forEach(d => {
      initialValues[d.name] = d.value;
    });
    setValues(initialValues);
  }, [shape]);

  const handleSliderChange = (name: string, val: number) => {
    setValues(prev => ({ ...prev, [name]: val }));
  };

  const results = useMemo(() => {
    const v = values;
    const PI = Math.PI;

    switch (shape.id) {
      case 'square': {
        const s = v.side || 0;
        return { 'Area': s * s, 'Perimeter': 4 * s };
      }
      case 'rectangle': {
        const l = v.length || 0;
        const w = v.width || 0;
        return { 'Area': l * w, 'Perimeter': 2 * (l + w) };
      }
      case 'triangle': {
        const b = v.base || 0;
        const h = v.height || 0;
        return { 'Area': 0.5 * b * h };
      }
      case 'circle': {
        const r = v.radius || 0;
        return { 'Area': PI * r * r, 'Circumference': 2 * PI * r };
      }
      case 'parallelogram': {
        const b = v.base || 0;
        const h = v.height || 0;
        return { 'Area': b * h };
      }
      case 'trapezium': {
        const a = v.a || 0;
        const b = v.b || 0;
        const h = v.height || 0;
        return { 'Area': 0.5 * (a + b) * h };
      }
      case 'cube': {
        const s = v.side || 0;
        return { 'Volume': s * s * s, 'Surface Area': 6 * s * s };
      }
      case 'cuboid': {
        const l = v.length || 0;
        const w = v.width || 0;
        const h = v.height || 0;
        return { 'Volume': l * w * h, 'Surface Area': 2 * (l * w + w * h + h * l) };
      }
      case 'cylinder': {
        const r = v.radius || 0;
        const h = v.height || 0;
        return { 'Volume': PI * r * r * h, 'Surface Area': 2 * PI * r * (r + h) };
      }
      case 'cone': {
        const r = v.radius || 0;
        const h = v.height || 0;
        const l = Math.sqrt(r * r + h * h);
        return { 'Volume': (1 / 3) * PI * r * r * h, 'Surface Area': PI * r * (r + l) };
      }
      case 'sphere': {
        const r = v.radius || 0;
        return { 'Volume': (4 / 3) * PI * r * r * r, 'Surface Area': 4 * PI * r * r };
      }
      case 'hemisphere': {
        const r = v.radius || 0;
        return { 'Volume': (2 / 3) * PI * r * r * r, 'Surface Area': 3 * PI * r * r };
      }
      default:
        return {};
    }
  }, [values, shape.id]);

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <div className="flex flex-col md:flex-row gap-8 items-start">
          {/* Left Side: Renderer */}
          <div className="w-full md:w-1/2 aspect-square bg-slate-50 rounded-xl border border-dashed border-slate-300 flex items-center justify-center overflow-hidden">
            <ShapeRenderer shapeId={shape.id} dimensions={values} />
          </div>

          {/* Right Side: Controls */}
          <div className="w-full md:w-1/2 space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-slate-800">{shape.name}</h2>
              <p className="text-slate-500 text-sm mt-1">{shape.explanation}</p>
            </div>

            <div className="space-y-4">
              {shape.dimensions.map((dim) => (
                <div key={dim.name} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <label className="text-sm font-semibold text-slate-700">{dim.label}</label>
                    <span className="text-sm font-mono bg-slate-100 px-2 py-0.5 rounded text-indigo-600">
                      {values[dim.name] || dim.value} {dim.unit}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={dim.min}
                    max={dim.max}
                    step={dim.step}
                    value={values[dim.name] || dim.value}
                    onChange={(e) => handleSliderChange(dim.name, parseFloat(e.target.value))}
                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                  />
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-slate-100">
              <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                <Calculator size={16} /> Results
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {Object.entries(results).map(([label, val]) => (
                  <div key={label} className="bg-indigo-50 p-3 rounded-xl border border-indigo-100">
                    <p className="text-xs font-semibold text-indigo-400 mb-1">{label}</p>
                    <p className="text-lg font-bold text-indigo-700">
                      {/* Cast val to number as TypeScript might infer it as any/unknown from Object.entries */}
                      {(val as number).toLocaleString(undefined, { maximumFractionDigits: 2 })}
                      <span className="text-xs ml-1">
                        {label.includes('Area') || label.includes('Surface') ? 'cm²' : label.includes('Volume') ? 'cm³' : 'cm'}
                      </span>
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
            <Calculator size={18} className="text-indigo-600" /> Formulas
          </h3>
          <div className="space-y-3">
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
              <p className="text-sm font-bold text-indigo-600">{shape.formulas.primary}</p>
            </div>
            {shape.formulas.secondary && (
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                <p className="text-sm font-bold text-indigo-600">{shape.formulas.secondary}</p>
              </div>
            )}
          </div>
        </div>

        <div className="bg-indigo-600 p-6 rounded-2xl border border-indigo-700 shadow-lg text-white">
          <h3 className="font-bold mb-4 flex items-center gap-2">
            <HelpCircle size={18} /> Quick Tip
          </h3>
          <p className="text-indigo-100 text-sm leading-relaxed">
            Move the sliders to see how the shape changes! Notice how doubling the radius of a circle makes the area four times larger. That's because of the <strong>r²</strong> in the formula!
          </p>
        </div>
      </div>
    </div>
  );
};

export default Visualizer;
