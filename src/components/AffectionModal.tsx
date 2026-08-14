import React, { useState } from 'react';
import { CharacterId } from '../types';
import { CHARACTERS, CHARACTER_LIST } from '../data/characters';
import { CharacterSprite } from './CharacterSprite';
import { X, Heart, Sparkles, BookOpen, Shield, Flame } from 'lucide-react';
import { soundEngine } from '../utils/audio';

interface AffectionModalProps {
  initialCharacterId?: CharacterId;
  affection: Record<CharacterId, number>;
  isOpen: boolean;
  onClose: () => void;
}

export const AffectionModal: React.FC<AffectionModalProps> = ({
  initialCharacterId = 'chen',
  affection,
  isOpen,
  onClose,
}) => {
  const [selectedId, setSelectedId] = useState<CharacterId>(initialCharacterId);
  const [giftEffect, setGiftEffect] = useState<string | null>(null);

  if (!isOpen) return null;

  const char = CHARACTERS[selectedId];
  const score = affection[selectedId] || 0;

  // Heart rendering helper
  const renderHeartRating = (val: number) => {
    const total = 10;
    const filled = Math.min(total, Math.max(0, Math.round((val / 100) * total)));
    return (
      <div className="flex items-center space-x-1">
        {Array.from({ length: total }).map((_, i) => (
          <span
            key={i}
            className={`text-sm ${
              i < filled ? 'text-rose-500 scale-110 drop-shadow-[0_0_6px_rgba(244,63,94,0.8)]' : 'text-stone-700'
            }`}
          >
            ♥
          </span>
        ))}
      </div>
    );
  };

  const handleGiveGift = () => {
    soundEngine.playSfx('heart');
    setGiftEffect(`你向${char.name}赠送了【${char.favoriteBlocks[0]}】！${char.name}对你的好感度满溢！`);
    setTimeout(() => setGiftEffect(null), 3000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-md select-none animate-fadeIn">
      <div className="mc-box w-full max-w-4xl max-h-[90vh] rounded-2xl flex flex-col overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-stone-700 bg-stone-900/90">
          <div className="flex items-center space-x-2 font-mc text-amber-300">
            <Heart className="text-rose-500 fill-rose-500" size={18} />
            <span className="text-base sm:text-lg mc-glow-gold">冒险同伴好感图鉴 (Affection Dossier)</span>
          </div>
          <button
            onClick={() => { soundEngine.playSfx('click'); onClose(); }}
            className="p-1 rounded text-stone-400 hover:text-stone-100 hover:bg-stone-800 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Character Tab Selector */}
        <div className="flex overflow-x-auto p-2 bg-stone-950/80 border-b border-stone-800 gap-1.5 scrollbar-thin">
          {CHARACTER_LIST.map((c) => {
            const isSel = c.id === selectedId;
            const cScore = affection[c.id] || 0;
            return (
              <button
                key={c.id}
                onClick={() => {
                  soundEngine.playSfx('click');
                  setSelectedId(c.id);
                }}
                className={`px-3 py-2 rounded-lg font-mc text-xs sm:text-sm flex items-center space-x-2 shrink-0 transition-all ${
                  isSel
                    ? 'bg-stone-800 border-2 text-stone-100 shadow-md scale-105'
                    : 'bg-stone-900/50 border border-stone-800 text-stone-400 hover:text-stone-200'
                }`}
                style={{ borderColor: isSel ? c.color : 'transparent' }}
              >
                <span>{c.itemIcon}</span>
                <span style={{ color: isSel ? c.color : undefined }}>{c.name}</span>
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-black/40 text-amber-300 font-pixel">
                  {cScore}
                </span>
              </button>
            );
          })}
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-6 bg-stone-900/40">
          {/* Left: Pixel Art Portrait */}
          <div className="md:col-span-5 flex flex-col items-center justify-center p-4 rounded-xl bg-stone-950/60 border border-stone-800">
            <div className="w-56 h-72 flex items-center justify-center">
              <CharacterSprite characterId={char.id} expression="happy" scale={0.9} />
            </div>

            <div className="mt-3 text-center">
              <h3 className="font-mc text-lg font-bold" style={{ color: char.color }}>
                {char.name} ({char.pinyinName})
              </h3>
              <p className="text-xs text-stone-400 font-mc mt-0.5">{char.title}</p>
            </div>

            {/* Affection Progress */}
            <div className="w-full mt-4 p-3 rounded-lg bg-stone-900 border border-stone-800">
              <div className="flex justify-between items-center text-xs font-mc mb-1.5">
                <span className="text-stone-400">当前好感度:</span>
                <span className="text-amber-400 font-pixel font-bold">{score} / 100</span>
              </div>
              <div className="flex justify-center mb-2">{renderHeartRating(score)}</div>

              {/* Progress bar */}
              <div className="w-full h-2.5 bg-stone-950 rounded-full overflow-hidden border border-stone-800">
                <div
                  className="h-full transition-all duration-500 rounded-full"
                  style={{
                    width: `${Math.min(100, score)}%`,
                    backgroundColor: char.color,
                  }}
                />
              </div>
            </div>

            {/* Secret Gift Button */}
            <button
              onClick={handleGiveGift}
              className="mt-3 w-full mc-button-green py-2 px-3 rounded-lg text-xs font-mc text-green-100 flex items-center justify-center space-x-1.5"
            >
              <Sparkles size={14} className="text-yellow-300" />
              <span>赠送心仪方块礼物</span>
            </button>
            {giftEffect && (
              <p className="text-[11px] text-amber-300 font-mc mt-2 text-center animate-pulse">
                {giftEffect}
              </p>
            )}
          </div>

          {/* Right: Detailed Lore & Bio */}
          <div className="md:col-span-7 flex flex-col space-y-4">
            {/* Motto */}
            <div className="p-3.5 rounded-xl bg-stone-950/80 border border-stone-800 font-mc text-xs sm:text-sm text-stone-200 italic border-l-4" style={{ borderLeftColor: char.color }}>
              {char.motto}
            </div>

            {/* Personality & Description */}
            <div className="p-4 rounded-xl bg-stone-950/60 border border-stone-800 space-y-3">
              <div>
                <h4 className="text-xs font-bold text-amber-300 font-mc mb-1 flex items-center space-x-1.5">
                  <Shield size={14} />
                  <span>角色定位与性格</span>
                </h4>
                <p className="text-xs sm:text-sm text-stone-300 leading-relaxed font-sans">
                  {char.personality}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-bold text-sky-300 font-mc mb-1 flex items-center space-x-1.5">
                  <BookOpen size={14} />
                  <span>外貌与装束设定</span>
                </h4>
                <p className="text-xs sm:text-sm text-stone-400 leading-relaxed font-sans">
                  {char.description}
                </p>
              </div>
            </div>

            {/* Signature Gear & Favorite Blocks */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-3 rounded-xl bg-stone-950/60 border border-stone-800">
                <span className="text-xs text-stone-400 font-mc block mb-1">专属标志装备:</span>
                <span className="text-xs font-bold text-stone-200 font-mc flex items-center space-x-1">
                  <span>{char.itemIcon}</span>
                  <span>{char.signatureItem}</span>
                </span>
              </div>

              <div className="p-3 rounded-xl bg-stone-950/60 border border-stone-800">
                <span className="text-xs text-stone-400 font-mc block mb-1">最喜爱的MC方块:</span>
                <div className="flex flex-wrap gap-1">
                  {char.favoriteBlocks.map((b, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-0.5 rounded bg-stone-800 text-[11px] text-amber-300 font-mc border border-stone-700"
                    >
                      {b}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Ending Preview Requirement */}
            <div className="p-3.5 rounded-xl bg-stone-950/90 border border-amber-500/40">
              <div className="flex items-center space-x-1.5 text-xs text-amber-300 font-mc font-bold mb-1">
                <Flame size={14} className="text-orange-400" />
                <span>个人专属结局达成指引</span>
              </div>
              <p className="text-xs text-stone-300 leading-relaxed font-sans">
                在第四幕与第五幕决战前夜，选择与{char.name}深度互动并将好感度提升至
                <span className="text-amber-400 font-bold"> 50点以上</span>，在终局归宿时即可触发
                <span style={{ color: char.color }} className="font-bold">
                  【{char.name}专属大结局】
                </span>
                ！
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
