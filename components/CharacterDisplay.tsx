import React from 'react';
import { Loader2 } from 'lucide-react';

interface CharacterDisplayProps {
  imageUrl: string | null;
  isLoading: boolean;
  narrative: string;
}

export const CharacterDisplay: React.FC<CharacterDisplayProps> = ({ imageUrl, isLoading, narrative }) => {
  return (
    <div className="flex flex-col items-center w-full max-w-lg mx-auto">
      <div className="relative w-full aspect-square bg-white rounded-3xl shadow-xl overflow-hidden border-8 border-white ring-1 ring-gray-100 mb-6">
        {isLoading ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-gray-50 text-secondary">
            <Loader2 className="w-16 h-16 animate-spin mb-4" />
            <p className="text-gray-500 font-medium animate-pulse">Gemini 正在施展魔法...</p>
          </div>
        ) : imageUrl ? (
          <img 
            src={imageUrl} 
            alt="Character" 
            className="w-full h-full object-cover animate-fade-in"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-gray-50">
             <span className="text-6xl animate-bounce-slow">🥚</span>
          </div>
        )}
      </div>
      
      {narrative && (
        <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-sm border border-orange-100 max-w-md">
          <p className="text-lg text-gray-700 leading-relaxed text-center font-medium">
            {narrative}
          </p>
        </div>
      )}
    </div>
  );
};