import React from 'react';
import { ChoiceOption } from '../types';
import { CHARACTERS } from '../data/characters';
import { soundEngine } from '../utils/audio';

interface ChoiceOverlayProps {
  choices: ChoiceOption[];
  onSelectChoice: (choice: ChoiceOption) => void;
}

export const ChoiceOverlay: React.FC<ChoiceOverlayProps> = ({
  choices,
  onSelectChoice,
}) => {
  const letters = ['A', 'B', 'C', 'D', 'E'];

  return (
    <div className="w-full max-w-4xl mx-auto px-4 my-auto flex flex-col space-y-3 z-40 select-none animate-fadeIn">
      <div className="text-center font-mc text-amber-300 text-xs sm:text-sm mc-glow-gold mb-1 font-bold tracking-widest uppercase">
        ✦ 请做出你的关键抉择 ✦
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {choices.map((choice, index) => {
          const targetChar = choice.targetCharacter ? CHARACTERS[choice.targetCharacter] : null;
          const letter = letters[index] || `${index + 1}`;

          return (
            <button
              key={choice.id}
              onClick={() => {
                soundEngine.playSfx(choice.soundEffect || 'pickup');
                onSelectChoice(choice);
              }}
              onMouseEnter={() => soundEngine.playSfx('click')}
              className="w-full bg-[#8b8b8b] hover:bg-[#a0a0a0] active:bg-[#777777] text-black border-4 border-t-[#c6c6c6] border-l-[#c6c6c6] border-b-[#444444] border-r-[#444444] p-3.5 sm:p-4 text-left flex items-center justify-between font-mc cursor-pointer shadow-lg transition-all transform hover:-translate-y-0.5"
            >
              <div className="flex items-start space-x-2.5 pr-2">
                <span className="font-bold text-stone-900 text-sm sm:text-base shrink-0 select-none">
                  [{letter}]
                </span>
                <div>
                  <span className="text-xs sm:text-sm font-bold text-black leading-snug">
                    {choice.text}
                  </span>
                  {choice.reactionText && (
                    <p className="text-[11px] text-stone-800 mt-1 italic font-sans font-medium">
                      {choice.reactionText}
                    </p>
                  )}
                </div>
              </div>

              {targetChar && (
                <div className="shrink-0 flex items-center space-x-1 px-2 py-0.5 bg-black/60 border border-black text-xs rounded-sm">
                  <span className="text-sm">{targetChar.itemIcon}</span>
                  <span style={{ color: targetChar.color }} className="font-bold text-[11px] hidden sm:inline">
                    {targetChar.name}
                  </span>
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

