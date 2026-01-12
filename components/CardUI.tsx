
import React from 'react';

interface CardUIProps {
  value: number;
  isSelected: boolean;
  onClick: () => void;
  disabled?: boolean;
}

const CardUI: React.FC<CardUIProps> = ({ value, isSelected, onClick, disabled }) => {
  // Map value to display rank
  const getRank = (v: number) => {
    if (v === 1) return 'A';
    if (v === 11) return 'J';
    if (v === 12) return 'Q';
    if (v === 13) return 'K';
    return v.toString();
  };

  const isSpecial = value > 10 || value === 1;

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`
        relative w-24 h-36 rounded-xl shadow-lg border-2 transition-all duration-200 transform
        ${isSelected ? 'border-yellow-400 -translate-y-4 scale-110 shadow-yellow-200/50' : 'border-white hover:-translate-y-2 hover:shadow-xl'}
        ${disabled ? 'opacity-50 grayscale' : 'bg-white'}
        flex flex-col items-center justify-between p-3
      `}
    >
      <div className="w-full flex justify-start">
        <span className={`text-xl font-bold ${isSpecial ? 'text-red-500' : 'text-slate-800'}`}>
          {getRank(value)}
        </span>
      </div>
      
      <div className="flex items-center justify-center flex-grow">
        <span className={`text-4xl font-bold ${isSpecial ? 'text-red-500' : 'text-slate-800'}`}>
          {value}
        </span>
      </div>

      <div className="w-full flex justify-end transform rotate-180">
        <span className={`text-xl font-bold ${isSpecial ? 'text-red-500' : 'text-slate-800'}`}>
          {getRank(value)}
        </span>
      </div>
    </button>
  );
};

export default CardUI;
