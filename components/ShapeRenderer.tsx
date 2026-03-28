
import React from 'react';
import { ShapeType } from '../types';

interface ShapeRendererProps {
  shapeId: string;
  dimensions: Record<string, number>;
}

const ShapeRenderer: React.FC<ShapeRendererProps> = ({ shapeId, dimensions }) => {
  const PI = Math.PI;
  const scale = 15; // pixels per cm for rendering
  const centerX = 150;
  const centerY = 150;

  const getColor = (depth: number = 0) => {
    const shades = ['fill-indigo-500', 'fill-indigo-600', 'fill-indigo-700', 'fill-indigo-400'];
    return shades[depth % shades.length];
  };

  const render2D = () => {
    switch (shapeId) {
      case 'square': {
        const s = (dimensions.side || 5) * scale;
        return <rect x={centerX - s / 2} y={centerY - s / 2} width={s} height={s} className={`${getColor()} stroke-indigo-800 stroke-2`} />;
      }
      case 'rectangle': {
        const l = (dimensions.length || 10) * scale;
        const w = (dimensions.width || 6) * scale;
        return <rect x={centerX - l / 2} y={centerY - w / 2} width={l} height={w} className={`${getColor()} stroke-indigo-800 stroke-2`} />;
      }
      case 'triangle': {
        const b = (dimensions.base || 8) * scale;
        const h = (dimensions.height || 6) * scale;
        const points = `${centerX - b / 2},${centerY + h / 2} ${centerX + b / 2},${centerY + h / 2} ${centerX},${centerY - h / 2}`;
        return <polygon points={points} className={`${getColor()} stroke-indigo-800 stroke-2`} />;
      }
      case 'circle': {
        const r = (dimensions.radius || 5) * scale;
        return (
          <g>
            <circle cx={centerX} cy={centerY} r={r} className={`${getColor()} stroke-indigo-800 stroke-2`} />
            <line x1={centerX} y1={centerY} x2={centerX + r} y2={centerY} className="stroke-white stroke-2 stroke-dasharray-4" />
            <text x={centerX + r / 2} y={centerY - 5} className="text-[10px] font-bold fill-white" textAnchor="middle">r</text>
          </g>
        );
      }
      case 'parallelogram': {
        const b = (dimensions.base || 10) * scale;
        const h = (dimensions.height || 6) * scale;
        const offset = h / 2;
        const points = `${centerX - b / 2 + offset},${centerY - h / 2} ${centerX + b / 2 + offset},${centerY - h / 2} ${centerX + b / 2 - offset},${centerY + h / 2} ${centerX - b / 2 - offset},${centerY + h / 2}`;
        return <polygon points={points} className={`${getColor()} stroke-indigo-800 stroke-2`} />;
      }
      case 'trapezium': {
        const a = (dimensions.a || 6) * scale;
        const b = (dimensions.b || 10) * scale;
        const h = (dimensions.height || 5) * scale;
        const points = `${centerX - a / 2},${centerY - h / 2} ${centerX + a / 2},${centerY - h / 2} ${centerX + b / 2},${centerY + h / 2} ${centerX - b / 2},${centerY + h / 2}`;
        return <polygon points={points} className={`${getColor()} stroke-indigo-800 stroke-2`} />;
      }
      default:
        return null;
    }
  };

  const render3D = () => {
    switch (shapeId) {
      case 'cube': {
        const s = (dimensions.side || 4) * scale;
        const off = s * 0.4;
        return (
          <g>
            <rect x={centerX - s / 2 + off} y={centerY - s / 2 - off} width={s} height={s} className="fill-indigo-700 opacity-40" />
            <line x1={centerX - s / 2} y1={centerY - s / 2} x2={centerX - s / 2 + off} y2={centerY - s / 2 - off} className="stroke-indigo-800 stroke-2" />
            <line x1={centerX + s / 2} y1={centerY - s / 2} x2={centerX + s / 2 + off} y2={centerY - s / 2 - off} className="stroke-indigo-800 stroke-2" />
            <line x1={centerX - s / 2} y1={centerY + s / 2} x2={centerX - s / 2 + off} y2={centerY + s / 2 - off} className="stroke-indigo-800 stroke-2" />
            <line x1={centerX + s / 2} y1={centerY + s / 2} x2={centerX + s / 2 + off} y2={centerY + s / 2 - off} className="stroke-indigo-800 stroke-2" />
            <rect x={centerX - s / 2} y={centerY - s / 2} width={s} height={s} className={`${getColor()} opacity-90 stroke-indigo-800 stroke-2`} />
          </g>
        );
      }
      case 'cuboid': {
        const l = (dimensions.length || 8) * scale;
        const w = (dimensions.width || 5) * scale;
        const h = (dimensions.height || 4) * scale;
        const off = w * 0.5;
        return (
          <g>
            <rect x={centerX - l / 2 + off} y={centerY - h / 2 - off} width={l} height={h} className="fill-indigo-700 opacity-40" />
            <line x1={centerX - l / 2} y1={centerY - h / 2} x2={centerX - l / 2 + off} y2={centerY - h / 2 - off} className="stroke-indigo-800 stroke-2" />
            <line x1={centerX + l / 2} y1={centerY - h / 2} x2={centerX + l / 2 + off} y2={centerY - h / 2 - off} className="stroke-indigo-800 stroke-2" />
            <line x1={centerX - l / 2} y1={centerY + h / 2} x2={centerX - l / 2 + off} y2={centerY + h / 2 - off} className="stroke-indigo-800 stroke-2" />
            <line x1={centerX + l / 2} y1={centerY + h / 2} x2={centerX + l / 2 + off} y2={centerY + h / 2 - off} className="stroke-indigo-800 stroke-2" />
            <rect x={centerX - l / 2} y={centerY - h / 2} width={l} height={h} className={`${getColor()} opacity-90 stroke-indigo-800 stroke-2`} />
          </g>
        );
      }
      case 'cylinder': {
        const r = (dimensions.radius || 3) * scale;
        const h = (dimensions.height || 10) * scale;
        return (
          <g>
            <ellipse cx={centerX} cy={centerY + h / 2} rx={r} ry={r * 0.4} className={`${getColor()} stroke-indigo-800 stroke-2`} />
            <rect x={centerX - r} y={centerY - h / 2} width={r * 2} height={h} className={`${getColor()} opacity-90 stroke-indigo-800 stroke-0`} />
            <line x1={centerX - r} y1={centerY - h / 2} x2={centerX - r} y2={centerY + h / 2} className="stroke-indigo-800 stroke-2" />
            <line x1={centerX + r} y1={centerY - h / 2} x2={centerX + r} y2={centerY + h / 2} className="stroke-indigo-800 stroke-2" />
            <ellipse cx={centerX} cy={centerY - h / 2} rx={r} ry={r * 0.4} className="fill-indigo-400 stroke-indigo-800 stroke-2" />
          </g>
        );
      }
      case 'sphere': {
        const r = (dimensions.radius || 6) * scale;
        return (
          <g>
            <circle cx={centerX} cy={centerY} r={r} className={`${getColor()} opacity-90 stroke-indigo-800 stroke-2`} />
            <ellipse cx={centerX} cy={centerY} rx={r} ry={r * 0.3} className="fill-none stroke-indigo-800 opacity-40 stroke-1" />
            <ellipse cx={centerX} cy={centerY} rx={r * 0.3} ry={r} className="fill-none stroke-indigo-800 opacity-40 stroke-1" />
          </g>
        );
      }
      case 'cone': {
        const r = (dimensions.radius || 4) * scale;
        const h = (dimensions.height || 8) * scale;
        return (
          <g>
            <ellipse cx={centerX} cy={centerY + h / 2} rx={r} ry={r * 0.4} className={`${getColor()} stroke-indigo-800 stroke-2`} />
            <polygon points={`${centerX - r},${centerY + h / 2} ${centerX + r},${centerY + h / 2} ${centerX},${centerY - h / 2}`} className={`${getColor()} opacity-90 stroke-indigo-800 stroke-2`} />
          </g>
        );
      }
      case 'hemisphere': {
        const r = (dimensions.radius || 6) * scale;
        return (
          <g>
            <path d={`M ${centerX - r} ${centerY} A ${r} ${r} 0 0 0 ${centerX + r} ${centerY} Z`} className={`${getColor()} opacity-90 stroke-indigo-800 stroke-2`} />
            <ellipse cx={centerX} cy={centerY} rx={r} ry={r * 0.4} className="fill-indigo-400 stroke-indigo-800 stroke-2" />
          </g>
        );
      }
      default:
        return null;
    }
  };

  return (
    <svg width="300" height="300" viewBox="0 0 300 300" className="drop-shadow-xl overflow-visible">
      {['square', 'rectangle', 'triangle', 'circle', 'parallelogram', 'trapezium'].includes(shapeId) ? render2D() : render3D()}
    </svg>
  );
};

export default ShapeRenderer;
