import React from 'react';
import { SaveSlotData } from '../types';
import { CHARACTERS } from '../data/characters';
import { X, Save, FolderOpen, Trash2, Clock, MapPin } from 'lucide-react';
import { soundEngine } from '../utils/audio';

interface SaveLoadModalProps {
  mode: 'save' | 'load';
  isOpen: boolean;
  slots: (SaveSlotData | null)[];
  onClose: () => void;
  onSaveSlot: (slotIndex: number) => void;
  onLoadSlot: (slotIndex: number) => void;
  onDeleteSlot: (slotIndex: number) => void;
}

export const SaveLoadModal: React.FC<SaveLoadModalProps> = ({
  mode,
  isOpen,
  slots,
  onClose,
  onSaveSlot,
  onLoadSlot,
  onDeleteSlot,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-md select-none animate-fadeIn">
      <div className="mc-box w-full max-w-3xl max-h-[88vh] rounded-2xl flex flex-col overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-stone-700 bg-stone-900/90">
          <div className="flex items-center space-x-2 font-mc text-amber-300">
            {mode === 'save' ? (
              <>
                <Save className="text-emerald-400" size={18} />
                <span className="text-base sm:text-lg mc-glow-gold">保存冒险进度 (Save Game)</span>
              </>
            ) : (
              <>
                <FolderOpen className="text-amber-400" size={18} />
                <span className="text-base sm:text-lg mc-glow-gold">读取冒险存档 (Load Game)</span>
              </>
            )}
          </div>
          <button
            onClick={() => { soundEngine.playSfx('click'); onClose(); }}
            className="p-1 rounded text-stone-400 hover:text-stone-100 hover:bg-stone-800 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Slot Grid */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 grid grid-cols-1 md:grid-cols-2 gap-4 bg-stone-950/60">
          {slots.map((slot, index) => {
            const hasData = slot !== null;

            return (
              <div
                key={index}
                className={`p-4 rounded-xl border flex flex-col justify-between transition-all ${
                  hasData
                    ? 'bg-stone-900/90 border-stone-700 hover:border-amber-400 shadow-md'
                    : 'bg-stone-950/40 border-stone-800 border-dashed text-stone-500'
                }`}
              >
                <div>
                  {/* Slot Number & Date */}
                  <div className="flex items-center justify-between pb-2 border-b border-stone-800 mb-2">
                    <span className="px-2 py-0.5 rounded bg-stone-800 text-amber-400 font-pixel text-xs font-bold border border-stone-700">
                      SLOT {index + 1}
                    </span>
                    {hasData && (
                      <span className="text-[11px] text-stone-400 font-mc flex items-center space-x-1">
                        <Clock size={12} />
                        <span>{slot.dateString}</span>
                      </span>
                    )}
                  </div>

                  {/* Slot Content Preview */}
                  {hasData ? (
                    <div className="space-y-2">
                      <div className="flex items-center space-x-1.5 text-xs text-emerald-400 font-mc font-bold">
                        <MapPin size={13} />
                        <span>第 {slot.actNumber} 幕剧情</span>
                        <span className="text-stone-400 font-normal">({slot.speakerName})</span>
                      </div>

                      <p className="text-xs text-stone-300 line-clamp-2 italic font-sans bg-black/40 p-2 rounded border border-stone-800">
                        “{slot.previewText}”
                      </p>

                      {/* Affection mini tags */}
                      <div className="flex flex-wrap gap-1 pt-1">
                        {Object.entries(slot.affection || {}).map(([cid, val]) => {
                          const c = CHARACTERS[cid as keyof typeof CHARACTERS];
                          if (!c || val === 0) return null;
                          return (
                            <span
                              key={cid}
                              className="text-[10px] px-1.5 py-0.5 rounded bg-black/60 text-stone-300 font-mc border border-stone-800 flex items-center space-x-1"
                            >
                              <span>{c.itemIcon}</span>
                              <span style={{ color: c.color }}>{c.name}:</span>
                              <span className="text-amber-400 font-pixel">{val}</span>
                            </span>
                          );
                        })}
                      </div>
                    </div>
                  ) : (
                    <div className="py-8 text-center text-xs font-mc text-stone-600">
                      —— 空存档位 (Empty Slot) ——
                    </div>
                  )}
                </div>

                {/* Actions */}
                <div className="mt-4 pt-2 border-t border-stone-800/80 flex items-center justify-end space-x-2">
                  {mode === 'save' ? (
                    <button
                      onClick={() => {
                        soundEngine.playSfx('exp');
                        onSaveSlot(index);
                      }}
                      className="mc-button-green px-3 py-1.5 rounded-lg text-xs font-mc text-green-100 flex items-center space-x-1.5"
                    >
                      <Save size={13} />
                      <span>{hasData ? '覆盖存档' : '保存至此'}</span>
                    </button>
                  ) : (
                    <button
                      disabled={!hasData}
                      onClick={() => {
                        if (hasData) {
                          soundEngine.playSfx('pickup');
                          onLoadSlot(index);
                        }
                      }}
                      className={`px-3 py-1.5 rounded-lg text-xs font-mc flex items-center space-x-1.5 ${
                        hasData
                          ? 'mc-button-diamond text-sky-100 cursor-pointer'
                          : 'bg-stone-800 text-stone-600 cursor-not-allowed'
                      }`}
                    >
                      <FolderOpen size={13} />
                      <span>读取存档</span>
                    </button>
                  )}

                  {hasData && (
                    <button
                      onClick={() => {
                        soundEngine.playSfx('oof');
                        onDeleteSlot(index);
                      }}
                      className="p-1.5 rounded hover:bg-red-950/60 text-stone-500 hover:text-red-400 transition-colors border border-transparent hover:border-red-800"
                      title="删除存档"
                    >
                      <Trash2 size={13} />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
