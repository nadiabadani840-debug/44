
import React from 'react';

interface ColorPaletteProps {
  selectedColor: string;
  onColorChange: (color: string) => void;
}

const COLORS = [
  '#ef4444', // red
  '#f97316', // orange
  '#eab308', // yellow
  '#22c55e', // green
  '#3b82f6', // blue
  '#8b5cf6', // violet
  '#ec4899', // pink
  '#4fd1c5', // teal (custom)
  '#64748b', // slate
];

const ColorPalette: React.FC<ColorPaletteProps> = ({ selectedColor, onColorChange }) => {
  return (
    <div className="flex justify-center items-center gap-2 mt-4 flex-wrap">
      {COLORS.map((color) => (
        <button
          key={color}
          onClick={() => onColorChange(color)}
          className={`w-8 h-8 rounded-full transition-transform transform hover:scale-110 focus:outline-none ${
            selectedColor === color ? 'ring-2 ring-offset-2 ring-teal-500' : ''
          }`}
          style={{ backgroundColor: color }}
          aria-label={`Select color ${color}`}
        />
      ))}
    </div>
  );
};

export default ColorPalette;
