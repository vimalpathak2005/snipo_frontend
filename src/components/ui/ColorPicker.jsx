// src/components/ui/ColorPicker.jsx
import React from 'react';

const ColorPicker = ({ value = '#7C3AED', onChange, label }) => {
  return (
    <div className="flex items-center gap-3">
      <div className="relative">
        <input
          type="color"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-10 h-10 rounded-lg border border-gray-200 cursor-pointer"
        />
        <div 
          className="absolute inset-0 rounded-lg pointer-events-none"
          style={{ backgroundColor: value, opacity: 0.1 }}
        />
      </div>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all text-sm font-mono"
        placeholder="#7C3AED"
      />
      {label && (
        <span className="text-sm text-gray-500">{label}</span>
      )}
    </div>
  );
};

export default ColorPicker;