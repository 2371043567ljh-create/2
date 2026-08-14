import React, { useState } from 'react';
import { EndingData, Achievement } from '../types';
import { ENDINGS_LIST, INITIAL_ACHIEVEMENTS } from '../data/endings';
import { CHARACTERS } from '../data/characters';
import { X, Trophy, Sparkles, CheckCircle2, Lock, Flame } from 'lucide-react';
import { soundEngine } from '../utils/audio';

interface GalleryModalProps {
  isOpen: boolean;
  unlockedEndings: string[];
  achievements: Achievement[];
  onClose: () => void;
}

export const GalleryModal: React.FC<GalleryModalProps> = ({
  isOpen,
  unlockedEndings,
  achievements,
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<'endings' | 'achievements'>('endings');
  const [selectedEnding, setSelectedEnding] = useState<EndingData | null>(null);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-md select-none animate-fadeIn">
      <div className="mc-box w-full max-w-4xl max-h-[88vh] rounded-2xl flex flex-col overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-stone-700 bg-stone-900/90">
          <div className="flex items-center space-x-3">
            <button
              onClick={() => { soundEngine.playSfx('click'); setActiveTab('endings'); }}
              className={`font-mc text-sm sm:text-base px-3 py-1.5 rounded-lg flex items-center space-x-1.5 transition-all ${
                activeTab === 'endings'
                  ? 'bg-amber-950/80 border border-amber-500 text-amber-300 shadow'
                  : 'text-stone-400 hover:text-stone-200'
              }`}
            >
              <Sparkles size={16} />
              <span>结局画廊 ({unlockedEndings.length}/{ENDINGS_LIST.length})</span>
            </button>

            <button
              onClick={() => { soundEngine.playSfx('click'); setActiveTab('achievements'); }}
              className={`font-mc text-sm sm:text-base px-3 py-1.5 rounded-lg flex items-center space-x-1.5 transition-all ${
                activeTab === 'achievements'
                  ? 'bg-amber-950/80 border border-amber-500 text-amber-300 shadow'
                  : 'text-stone-400 hover:text-stone-200'
              }`}
            >
              <Trophy size={16} />
              <span>成就典藏 ({achievements.filter((a) => a.unlocked).length}/{achievements.length})</span>
            </button>
          </div>

          <button
            onClick={() => { soundEngine.playSfx('click'); onClose(); }}
            className="p-1 rounded text-stone-400 hover:text-stone-100 hover:bg-stone-800 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Body Content */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 bg-stone-950/70">
          {activeTab === 'endings' ? (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {ENDINGS_LIST.map((ending) => {
                  const isUnlocked = unlockedEndings.includes(ending.id);
                  const char = ending.characterId ? CHARACTERS[ending.characterId] : null;

                  return (
                    <div
                      key={ending.id}
                      onClick={() => {
                        if (isUnlocked) {
                          soundEngine.playSfx('pickup');
                          setSelectedEnding(ending);
                        }
                      }}
                      className={`p-4 rounded-xl border flex flex-col justify-between transition-all ${
                        isUnlocked
                          ? 'bg-stone-900/90 border-amber-500/70 hover:border-amber-400 cursor-pointer shadow-lg hover:scale-[1.02]'
                          : 'bg-stone-950/40 border-stone-800 opacity-60'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between pb-2 border-b border-stone-800 mb-2">
                          <span className="text-2xl">{ending.icon}</span>
                          {isUnlocked ? (
                            <span className="px-2 py-0.5 rounded bg-emerald-950/80 text-emerald-400 text-[10px] font-mc border border-emerald-800 flex items-center space-x-1">
                              <CheckCircle2 size={11} />
                              <span>已解锁</span>
                            </span>
                          ) : (
                            <span className="px-2 py-0.5 rounded bg-stone-900 text-stone-500 text-[10px] font-mc flex items-center space-x-1">
                              <Lock size={11} />
                              <span>未达成</span>
                            </span>
                          )}
                        </div>

                        <h4
                          className="font-mc text-sm font-bold truncate mb-0.5"
                          style={{ color: isUnlocked ? ending.color : '#a1a1aa' }}
                        >
                          {isUnlocked ? ending.title : '【？？？未解锁结局】'}
                        </h4>
                        <p className="text-[11px] text-stone-400 font-mc mb-2">{ending.subtitle}</p>

                        <p className="text-xs text-stone-300 line-clamp-3 font-sans leading-relaxed">
                          {isUnlocked
                            ? ending.description
                            : ending.requirement}
                        </p>
                      </div>

                      {isUnlocked && (
                        <div className="mt-3 pt-2 border-t border-stone-800 text-[11px] text-amber-300 font-mc flex items-center justify-between">
                          <span>点击查看完整结语</span>
                          <span>✦</span>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Selected Ending Details Modal Popup */}
              {selectedEnding && (
                <div
                  onClick={() => setSelectedEnding(null)}
                  className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-black/80 select-none animate-fadeIn"
                >
                  <div
                    onClick={(e) => e.stopPropagation()}
                    className="mc-box max-w-lg w-full p-6 rounded-2xl space-y-4 shadow-2xl border-amber-500"
                  >
                    <div className="flex justify-between items-center pb-2 border-b border-stone-700">
                      <div className="flex items-center space-x-2">
                        <span className="text-2xl">{selectedEnding.icon}</span>
                        <h3 className="font-mc text-base font-bold text-amber-300">
                          {selectedEnding.title}
                        </h3>
                      </div>
                      <button
                        onClick={() => setSelectedEnding(null)}
                        className="text-stone-400 hover:text-stone-100"
                      >
                        <X size={18} />
                      </button>
                    </div>

                    <p className="font-mc text-xs text-stone-400">{selectedEnding.subtitle}</p>

                    <div className="p-4 rounded-xl bg-black/60 border border-stone-800 text-stone-100 text-sm font-sans leading-relaxed">
                      {selectedEnding.description}
                    </div>

                    <div className="text-[11px] text-stone-400 font-mc bg-stone-900 p-2.5 rounded border border-stone-800">
                      达成要求：{selectedEnding.requirement}
                    </div>
                  </div>
                </div>
              )}
            </div>
          ) : (
            /* Achievements Tab */
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {achievements.map((ach) => (
                <div
                  key={ach.id}
                  className={`p-4 rounded-xl border flex items-center space-x-4 ${
                    ach.unlocked
                      ? 'bg-stone-900/90 border-amber-500/60 shadow'
                      : 'bg-stone-950/40 border-stone-800 opacity-50'
                  }`}
                >
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl border shrink-0 ${
                      ach.unlocked
                        ? 'bg-amber-950/60 border-amber-500 text-amber-300'
                        : 'bg-stone-900 border-stone-800 text-stone-600'
                    }`}
                  >
                    {ach.icon}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2">
                      <h4
                        className={`font-mc text-sm font-bold truncate ${
                          ach.unlocked ? 'text-stone-100' : 'text-stone-500'
                        }`}
                      >
                        {ach.title}
                      </h4>
                      {ach.unlocked && (
                        <span className="text-[10px] px-1.5 py-0.2 rounded bg-emerald-950 text-emerald-400 font-mc border border-emerald-800">
                          达成!
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-stone-400 font-sans mt-0.5">
                      {ach.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
