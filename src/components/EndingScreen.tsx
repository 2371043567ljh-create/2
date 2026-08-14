import React from 'react';
import { EndingData, CharacterId } from '../types';
import { CHARACTERS } from '../data/characters';
import { CharacterSprite } from './CharacterSprite';
import { Sparkles, Trophy, RotateCcw, Heart, Eye } from 'lucide-react';
import { soundEngine } from '../utils/audio';

interface EndingScreenProps {
  ending: EndingData;
  affection: Record<CharacterId, number>;
  onRestart: () => void;
  onOpenGallery: () => void;
}

export const EndingScreen: React.FC<EndingScreenProps> = ({
  ending,
  affection,
  onRestart,
  onOpenGallery,
}) => {
  const char = ending.characterId ? CHARACTERS[ending.characterId] : null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-lg select-none overflow-y-auto animate-fadeIn">
      <div className="mc-box max-w-3xl w-full p-6 sm:p-8 rounded-2xl flex flex-col items-center text-center space-y-6 shadow-2xl border-amber-500 relative my-auto">
        {/* Top Floating Badge */}
        <div className="flex items-center space-x-2 px-4 py-1.5 rounded-full bg-amber-950/80 border border-amber-500 text-amber-300 font-mc text-xs sm:text-sm animate-pulse shadow-lg">
          <Sparkles size={16} />
          <span>恭喜通关 · 结局达成 (Ending Complete)</span>
          <Sparkles size={16} />
        </div>

        {/* Ending Title */}
        <div>
          <h1
            className="font-mc text-2xl sm:text-3xl md:text-4xl font-bold mc-glow-gold tracking-wide"
            style={{ color: ending.color }}
          >
            {ending.title}
          </h1>
          <p className="font-mc text-sm sm:text-base text-stone-300 mt-1.5">{ending.subtitle}</p>
        </div>

        {/* Character Visual / Genesis Miracle Visual */}
        {char ? (
          <div className="w-48 h-60 sm:w-56 sm:h-72 flex items-center justify-center my-2">
            <CharacterSprite characterId={char.id} expression="blush" scale={0.95} />
          </div>
        ) : (
          <div className="p-6 rounded-2xl bg-gradient-to-b from-amber-500/20 to-purple-500/20 border border-amber-400/50 flex flex-col items-center">
            <div className="text-5xl animate-bounce mb-2">✨🐉✨</div>
            <span className="font-mc text-amber-300 text-sm">【全员高好感羁绊 · 创世神迹】</span>
          </div>
        )}

        {/* Narrative Epilogue Box */}
        <div className="p-5 rounded-xl bg-stone-950/80 border border-stone-800 text-stone-200 text-sm sm:text-base font-sans leading-relaxed text-left space-y-3">
          <p className="border-l-4 border-amber-400 pl-3 italic text-stone-300">
            “{ending.description}”
          </p>
          <div className="pt-2 border-t border-stone-800/80 text-xs text-stone-400 font-mc">
            ✦ 终末之诗片段：“……你在爱着这个由方块构筑的世界。深呼吸，再次醒来吧。”
          </div>
        </div>

        {/* Final Affection Overview */}
        <div className="w-full p-4 rounded-xl bg-stone-900/60 border border-stone-800">
          <div className="text-xs font-mc text-stone-400 mb-2 flex items-center justify-center space-x-1">
            <Heart size={13} className="text-rose-500" />
            <span>最终小队好感度结算:</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
            {Object.entries(CHARACTERS).map(([cid, c]) => (
              <div
                key={cid}
                className="p-2 rounded bg-black/40 border border-stone-800 flex flex-col items-center text-xs font-mc"
              >
                <span className="text-base">{c.itemIcon}</span>
                <span style={{ color: c.color }} className="font-bold truncate mt-0.5">
                  {c.name}
                </span>
                <span className="text-amber-400 font-pixel mt-1 font-bold">
                  {affection[cid as CharacterId] || 0}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            onClick={() => {
              soundEngine.playSfx('exp');
              onRestart();
            }}
            className="mc-button-green px-5 py-2.5 rounded-xl font-mc text-sm text-green-100 flex items-center space-x-2 cursor-pointer shadow-lg"
          >
            <RotateCcw size={16} />
            <span>再来一局 (New Game+)</span>
          </button>

          <button
            onClick={() => {
              soundEngine.playSfx('pickup');
              onOpenGallery();
            }}
            className="mc-button px-5 py-2.5 rounded-xl font-mc text-sm text-amber-300 flex items-center space-x-2 cursor-pointer"
          >
            <Trophy size={16} />
            <span>查看画廊与成就</span>
          </button>
        </div>
      </div>
    </div>
  );
};
