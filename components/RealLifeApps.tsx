
import React from 'react';
import { Paintbrush, Droplets, Package, Construction, Fence, MapPin } from 'lucide-react';

const RealLifeApps: React.FC = () => {
  const apps = [
    {
      title: 'Painting Walls',
      icon: <Paintbrush className="text-orange-500" />,
      concept: 'Area',
      desc: 'Painters calculate the area of walls to know how much paint they need to buy.',
      detail: 'If a room has 4 walls, they add up all the areas!'
    },
    {
      title: 'Water Tanks',
      icon: <Droplets className="text-blue-500" />,
      concept: 'Volume',
      desc: 'Engineers use volume formulas to design tanks that can hold enough water for a city.',
      detail: 'Volume tells us the capacity of the tank.'
    },
    {
      title: 'Packaging Boxes',
      icon: <Package className="text-brown-500" />,
      concept: 'Surface Area',
      desc: 'Factories calculate surface area to minimize the cardboard used for shipping boxes.',
      detail: 'Less cardboard used means less waste and lower costs!'
    },
    {
      title: 'Road Construction',
      icon: <Construction className="text-yellow-600" />,
      concept: 'Area',
      desc: 'Civil engineers measure the area of roads to calculate how much asphalt is needed.',
      detail: 'Roads are just long rectangles or trapeziums!'
    },
    {
      title: 'Fencing a Garden',
      icon: <Fence className="text-green-600" />,
      concept: 'Perimeter',
      desc: 'Before buying a fence, you must measure the total distance around your property.',
      detail: 'This ensures you buy exactly the right length of wire or wood.'
    },
    {
      title: 'Travel & Navigation',
      icon: <MapPin className="text-red-500" />,
      concept: 'Distance',
      desc: 'GPS apps calculate perimeters and distances between cities to find the best route.',
      detail: 'Sometimes path length is more complex than a straight line!'
    }
  ];

  return (
    <div className="p-4 md:p-6 space-y-8 animate-fadeIn">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-slate-800">Real-Life Math</h2>
        <p className="text-slate-500">Geometry isn't just in textbooks – it's everywhere!</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {apps.map((app) => (
          <div key={app.title} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-all flex flex-col h-full">
            <div className="flex items-center gap-4 mb-4">
              <div className="p-3 bg-slate-50 rounded-2xl text-slate-800">
                {app.icon}
              </div>
              <div>
                <h3 className="font-bold text-slate-800">{app.title}</h3>
                <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-500 px-2 py-0.5 bg-indigo-50 rounded-full">
                  {app.concept}
                </span>
              </div>
            </div>
            <p className="text-slate-600 text-sm leading-relaxed flex-grow">
              {app.desc}
            </p>
            <div className="mt-4 pt-4 border-t border-slate-50">
              <p className="text-xs text-slate-400 italic">
                {app.detail}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-gradient-to-br from-indigo-600 to-violet-700 p-8 rounded-3xl text-white text-center">
        <h3 className="text-xl font-bold mb-2">Can you find math around you?</h3>
        <p className="text-indigo-100 text-sm opacity-90">
          Look at your water bottle, your desk, or even your football. Try to guess their shapes and use the visualizer to see how their volumes might change!
        </p>
      </div>
    </div>
  );
};

export default RealLifeApps;
