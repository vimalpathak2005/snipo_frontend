// src/components/ui/IconSelector.jsx
import React, { useState } from 'react';
import { 
  PenTool, Code, Layers, Smartphone, Globe, 
  Mail, MapPin, User, Briefcase, Award, Star,
  Heart, Zap, TrendingUp, Coffee, Smile,
  ChevronDown
} from 'lucide-react';

const icons = [
  { name: 'PenTool', component: PenTool, category: 'Design' },
  { name: 'Code', component: Code, category: 'Development' },
  { name: 'Layers', component: Layers, category: 'Design' },
  { name: 'Smartphone', component: Smartphone, category: 'Technology' },
  { name: 'Globe', component: Globe, category: 'Technology' },
  { name: 'Mail', component: Mail, category: 'Communication' },
  { name: 'MapPin', component: MapPin, category: 'Location' },
  { name: 'User', component: User, category: 'People' },
  { name: 'Briefcase', component: Briefcase, category: 'Business' },
  { name: 'Award', component: Award, category: 'Achievement' },
  { name: 'Star', component: Star, category: 'Ratings' },
  { name: 'Heart', component: Heart, category: 'Social' },
  { name: 'Zap', component: Zap, category: 'Technology' },
  { name: 'TrendingUp', component: TrendingUp, category: 'Business' },
  { name: 'Coffee', component: Coffee, category: 'Lifestyle' },
  { name: 'Smile', component: Smile, category: 'Social' }
];

const IconSelector = ({ value = 'PenTool', onChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  
  const selectedIcon = icons.find(icon => icon.name === value) || icons[0];
  const SelectedComponent = selectedIcon.component;

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all text-sm bg-white hover:bg-gray-50"
      >
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-purple-100 rounded flex items-center justify-center">
            <SelectedComponent className="w-3.5 h-3.5 text-purple-600" />
          </div>
          <span className="text-gray-700">{selectedIcon.name}</span>
          <span className="text-xs text-gray-500 ml-2">({selectedIcon.category})</span>
        </div>
        <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <>
          <div 
            className="fixed inset-0 z-10"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute z-20 mt-1 w-full bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-y-auto">
            <div className="p-2 grid grid-cols-2 gap-1">
              {icons.map((icon) => {
                const IconComponent = icon.component;
                return (
                  <button
                    key={icon.name}
                    type="button"
                    onClick={() => {
                      onChange(icon.name);
                      setIsOpen(false);
                    }}
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-50 transition-colors text-left
                      ${value === icon.name ? 'bg-purple-50 text-purple-700' : 'text-gray-700'}`}
                  >
                    <div className={`w-6 h-6 rounded flex items-center justify-center
                      ${value === icon.name ? 'bg-purple-200' : 'bg-gray-100'}`}>
                      <IconComponent className={`w-3.5 h-3.5 ${value === icon.name ? 'text-purple-600' : 'text-gray-600'}`} />
                    </div>
                    <span className="text-sm">{icon.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default IconSelector;