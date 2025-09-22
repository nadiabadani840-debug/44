
import React from 'react';

interface ColoringCanvasProps {
  svgPath: string;
  color: string;
}

const ColoringCanvas: React.FC<ColoringCanvasProps> = ({ svgPath, color }) => {
  return (
    <div className="w-full aspect-square bg-gray-100 rounded-lg p-4 flex items-center justify-center cursor-pointer overflow-hidden">
      <svg
        viewBox="0 0 100 100"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
      >
        <path
          d={svgPath}
          fill={color}
          stroke="#333"
          strokeWidth="2"
          strokeLinejoin="round"
          className="transition-colors duration-300"
        />
      </svg>
    </div>
  );
};

export default ColoringCanvas;
