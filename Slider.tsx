import React from 'react';

interface SliderProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  unit?: string;
}

const Slider: React.FC<SliderProps> = ({ label, value, min, max, step, onChange, unit }) => {
  const percentage = ((value - min) / (max - min)) * 100;

  return (
    <div className="w-full">
      <div className="flex justify-between items-center mb-2">
        <label className="text-gray-300 font-semibold">{label}</label>
        <span className="text-[#0A74FF] font-bold bg-black/50 px-2 py-1 rounded-md text-sm">
          {value}{unit}
        </span>
      </div>
      <div className="relative">
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={onChange}
          className="w-full h-2 bg-gray-700/50 rounded-lg appearance-none cursor-pointer slider-thumb"
          style={{
            background: `linear-gradient(to right, #0A74FF ${percentage}%, #374151 ${percentage}%)`
          }}
        />
      </div>
      <style>{`
        .slider-thumb::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 20px;
          height: 20px;
          background: #ffffff;
          border: 3px solid #0A74FF;
          border-radius: 50%;
          cursor: pointer;
          transition: all 0.15s ease-in-out;
        }
        .slider-thumb::-webkit-slider-thumb:hover {
          transform: scale(1.1);
          box-shadow: 0 0 10px #0A74FF;
        }
        .slider-thumb::-moz-range-thumb {
          width: 20px;
          height: 20px;
          background: #ffffff;
          border: 3px solid #0A74FF;
          border-radius: 50%;
          cursor: pointer;
          transition: all 0.15s ease-in-out;
        }
        .slider-thumb::-moz-range-thumb:hover {
            transform: scale(1.1);
            box-shadow: 0 0 10px #0A74FF;
        }
      `}</style>
    </div>
  );
};

export default Slider;