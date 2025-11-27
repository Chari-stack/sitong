import React from 'react';
import { Choice } from '../types';

interface StageControlsProps {
  choices: Choice[];
  onSelect: (choice: Choice) => void;
  disabled: boolean;
}

export const StageControls: React.FC<StageControlsProps> = ({ choices, onSelect, disabled }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full max-w-2xl mt-6 px-4">
      {choices.map((choice) => (
        <button
          key={choice.id}
          onClick={() => onSelect(choice)}
          disabled={disabled}
          className={`
            flex flex-col items-center justify-center p-6 rounded-2xl border-2 transition-all duration-300
            ${disabled 
              ? 'bg-gray-100 border-gray-200 cursor-not-allowed opacity-50' 
              : 'bg-white border-primary/20 hover:border-primary hover:shadow-lg hover:-translate-y-1 active:scale-95 cursor-pointer group'
            }
          `}
        >
          <div className={`text-4xl mb-3 ${disabled ? 'grayscale' : 'group-hover:scale-110 transition-transform'}`}>
            {choice.icon}
          </div>
          <span className="font-bold text-gray-700">{choice.label}</span>
        </button>
      ))}
    </div>
  );
};