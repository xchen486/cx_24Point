
import React from 'react';
import { Operator } from '../types';

interface OperatorSelectorProps {
  onSelect: (op: Operator) => void;
  onCancel: () => void;
  valA: number;
  valB: number;
}

const OperatorSelector: React.FC<OperatorSelectorProps> = ({ onSelect, onCancel, valA, valB }) => {
  const isDivisible = valB !== 0 && valA % valB === 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm px-4">
      <div className="bg-white rounded-3xl p-8 shadow-2xl w-full max-w-md animate-in fade-in zoom-in duration-200">
        <h3 className="text-2xl font-bold text-center mb-6 text-slate-800">
          选择一个运算: <span className="text-blue-600">{valA}</span> ? <span className="text-blue-600">{valB}</span>
        </h3>
        
        <div className="grid grid-cols-2 gap-4">
          <button
            onClick={() => onSelect('+')}
            className="flex flex-col items-center justify-center p-6 bg-slate-100 hover:bg-blue-500 hover:text-white rounded-2xl transition-colors group"
          >
            <span className="text-4xl mb-2">+</span>
            <span className="text-sm font-medium opacity-60 group-hover:opacity-100">加法</span>
          </button>
          
          <button
            onClick={() => onSelect('-')}
            className="flex flex-col items-center justify-center p-6 bg-slate-100 hover:bg-blue-500 hover:text-white rounded-2xl transition-colors group"
          >
            <span className="text-4xl mb-2">−</span>
            <span className="text-sm font-medium opacity-60 group-hover:opacity-100">减法</span>
          </button>
          
          <button
            onClick={() => onSelect('*')}
            className="flex flex-col items-center justify-center p-6 bg-slate-100 hover:bg-blue-500 hover:text-white rounded-2xl transition-colors group"
          >
            <span className="text-4xl mb-2">×</span>
            <span className="text-sm font-medium opacity-60 group-hover:opacity-100">乘法</span>
          </button>
          
          <div className="relative">
            <button
              disabled={!isDivisible}
              onClick={() => onSelect('/')}
              className={`w-full flex flex-col items-center justify-center p-6 rounded-2xl transition-colors group
                ${isDivisible ? 'bg-slate-100 hover:bg-blue-500 hover:text-white' : 'bg-slate-100 opacity-40 cursor-not-allowed'}
              `}
            >
              <span className="text-4xl mb-2">÷</span>
              <span className="text-sm font-medium opacity-60 group-hover:opacity-100">除法</span>
            </button>
            {!isDivisible && (
              <div className="absolute -bottom-2 left-0 right-0 text-center">
                <span className="text-[10px] text-red-500 font-bold bg-white px-2 rounded-full border border-red-200">
                  {valB === 0 ? '除数不能为0' : '除不尽哦!'}
                </span>
              </div>
            )}
          </div>
        </div>

        <button
          onClick={onCancel}
          className="w-full mt-8 py-4 rounded-xl text-slate-500 font-semibold hover:bg-slate-100 transition-colors"
        >
          取消选择
        </button>
      </div>
    </div>
  );
};

export default OperatorSelector;
