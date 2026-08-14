import React from 'react';
import { DialogLine } from '../types';
import { CHARACTERS } from '../data/characters';
import { X, ScrollText, Volume2 } from 'lucide-react';
import { soundEngine } from '../utils/audio';

interface HistoryLogModalProps {
  isOpen: boolean;
  history: DialogLine[];
  onClose: () => void;
}

export const HistoryLogModal: React.FC<HistoryLogModalProps> = ({
  isOpen,
  history,
  onClose,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-md select-none animate-fadeIn">
      <div className="mc-box w-full max-w-3xl max-h-[85vh] rounded-2xl flex flex-col overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-stone-700 bg-stone-900/90">
          <div className="flex items-center space-x-2 font-mc text-sky-300">
            <ScrollText size={18} />
            <span className="text-base sm:text-lg mc-glow-diamond">对话历史回顾 (Dialogue Log)</span>
          </div>
          <button
            onClick={() => { soundEngine.playSfx('click'); onClose(); }}
            className="p-1 rounded text-stone-400 hover:text-stone-100 hover:bg-stone-800 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Log Entries List */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 bg-stone-950/70">
          {history.length === 0 ? (
            <div className="text-center py-12 text-stone-500 font-mc text-sm">
              暂无已读对话记录
            </div>
          ) : (
            history.map((line, index) => {
              const speakerId = line.speakerId;
              const isChar = speakerId && speakerId in CHARACTERS;
              const char = isChar ? CHARACTERS[speakerId as keyof typeof CHARACTERS] : null;

              const speakerName =
                line.speakerName ||
                (char ? char.name : speakerId === 'narrator' ? '旁白' : '系统提示');

              return (
                <div
                  key={`${line.id}-${index}`}
                  className="p-3.5 rounded-xl bg-stone-900/60 border border-stone-800 flex flex-col space-y-1.5 hover:border-stone-700 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      {char && <span className="text-sm">{char.itemIcon}</span>}
                      <span
                        className="font-mc text-xs sm:text-sm font-bold"
                        style={{ color: char ? char.color : '#cbd5e1' }}
                      >
                        {speakerName}
                      </span>
                    </div>

                    <button
                      onClick={() => soundEngine.playSfx(line.sfx || 'click')}
                      className="p-1 text-stone-500 hover:text-amber-400 transition-colors"
                      title="重播场景音效"
                    >
                      <Volume2 size={13} />
                    </button>
                  </div>

                  <p className="text-xs sm:text-sm text-stone-200 font-mc leading-relaxed whitespace-pre-wrap pl-2 border-l-2 border-stone-700">
                    {line.text}
                  </p>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
