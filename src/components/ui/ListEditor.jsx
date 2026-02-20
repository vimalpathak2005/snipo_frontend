// src/components/ui/ListEditor.jsx
import React, { useState } from 'react';
import { Plus, X, GripVertical } from 'lucide-react';

const ListEditor = ({ 
  value = [], 
  onChange, 
  placeholder = 'Add item',
  maxItems = 10,
  minItems = 0,
  disabled = false
}) => {
  const [inputValue, setInputValue] = useState('');

  const handleAdd = () => {
    if (inputValue.trim() && value.length < maxItems) {
      onChange([...value, inputValue.trim()]);
      setInputValue('');
    }
  };

  const handleRemove = (index) => {
    const newValue = [...value];
    newValue.splice(index, 1);
    onChange(newValue);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAdd();
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex gap-2">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder={placeholder}
          disabled={disabled || value.length >= maxItems}
          className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all text-sm disabled:bg-gray-50 disabled:text-gray-500"
        />
        <button
          type="button"
          onClick={handleAdd}
          disabled={!inputValue.trim() || value.length >= maxItems || disabled}
          className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1 text-sm"
        >
          <Plus className="w-4 h-4" />
          Add
        </button>
      </div>

      {value.length > 0 && (
        <div className="space-y-2">
          {value.map((item, index) => (
            <div
              key={index}
              className="flex items-center gap-2 p-2 bg-gray-50 rounded-lg border border-gray-200 group"
            >
              <GripVertical className="w-4 h-4 text-gray-400 cursor-move opacity-0 group-hover:opacity-100 transition-opacity" />
              <span className="flex-1 text-sm text-gray-700">{item}</span>
              <button
                type="button"
                onClick={() => handleRemove(index)}
                disabled={disabled || value.length <= minItems}
                className="p-1 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}

      <div className="flex justify-between text-xs text-gray-500">
        <span>{value.length} / {maxItems} items</span>
        {value.length < minItems && (
          <span className="text-amber-600">Minimum {minItems} items required</span>
        )}
      </div>
    </div>
  );
};

export default ListEditor;