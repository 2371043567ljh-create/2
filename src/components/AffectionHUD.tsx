import React, { useState } from 'react';
import { CharacterId } from '../types';
import { CHARACTERS } from '../data/characters';
import { ChevronDown, ChevronUp, Eye, EyeOff, Heart } from 'lucide-react';

interface AffectionHUDProps {
  affection: Record<CharacterId, number>;
  activeSpeakerId?: CharacterId | 'player' | 'narrator' | 'system';
  recentGain?: {
    characterId: CharacterId;
    amount: number;
    text?: string;
  } | null;
  onOpenDossier: (characterId?: CharacterId) => void;
}

export const AffectionHUD: React.FC<AffectionHUDProps> = ({
  affection,
  activeSpeakerId,
  recentGain,
  onOpenDossier,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isHidden, setIsHidden] = useState(false);

  // Target character to highlight in single view
  const targetId: CharacterId =
    activeSpeakerId && activeSpeakerId in CHARACTERS
      ? (activeSpeakerId as CharacterId)
      : 'chen';

  const targetChar = CHARACTERS[targetId];
  const targetScore = affection[targetId] || 0;

  // Calculate total affection & adventurer LV
  const totalScore = (Object.values(affection) as number[]).reduce((sum, v) => sum + v, 0);
  const playerLevel = Math.max(1, Math.floor(totalScore / 25));

  // Render Minecraft styled pixel hearts (5 hearts max)
  const renderPixelHearts = (score: number, maxScore: number = 100) => {
    const totalHearts = 5;
    const filledHearts = Math.min(totalHearts, Math.max(0, Math.round((score / maxScore) * totalHearts)));

    return (
      <div className="flex items-center space-x-1">
        {Array.from({ length: totalHearts }).map((_, idx) => {
          const isFilled = idx < filledHearts;
          return (
            <span
              key={idx}
              className={`inline-block text-xs select-none ${
                isFilled ? 'text-rose-500 font-bold' : 'text-stone-700'
              }`}
            >
              ♥
            </span>
          );
        })}
      </div>
    );
  };

  // If minimized / hidden by user
  if (isHidden) {
    return (
      <div className="absolute top-3 right-3 z-30 flex flex-col items-end pointer-events-auto select-none space-y-1.5">
        {/* Floating Recent Gain Alert */}
        {recentGain && (
          <div className="px-3 py-1.5 bg-black/90 border-2 border-yellow-400 text-yellow-300 text-xs font-mc flex items-center space-x-2 animate-bounce shadow-[3px_3px_0_rgba(0,0,0,0.8)]">
            <span className="text-rose-400 font-bold">♥ +{recentGain.amount}</span>
            <span>[{CHARACTERS[recentGain.characterId].name}] 好感度上升!</span>
          </div>
        )}

        {/* Compact Toggle Pill */}
        <button
          onClick={() => setIsHidden(false)}
          className="bg-black/85 hover:bg-black text-stone-200 hover:text-white px-3 py-1.5 border-2 border-stone-600 hover:border-yellow-400 text-xs font-mc shadow-[3px_3px_0_rgba(0,0,0,0.8)] flex items-center space-x-2 transition-all cursor-pointer transform hover:scale-105"
          title="点击展开好感羁绊状态"
        >
          <Heart size={13} className="text-rose-500 fill-rose-500 animate-pulse" />
          <span className="text-yellow-400 font-bold">好感羁绊</span>
          <span className="bg-[#22c55e] text-black text-[10px] px-1.5 py-0.5 font-pixel font-bold">
            LVL {playerLevel}
          </span>
          <Eye size={12} className="text-stone-400 hover:text-white" />
        </button>
      </div>
    );
  }

  return (
    <div className="absolute top-3 right-3 z-30 flex flex-col items-end pointer-events-auto select-none space-y-2">
      {/* Floating Recent Gain Alert */}
      {recentGain && (
        <div
          className="px-3 py-1.5 bg-black/90 border-2 border-yellow-400 text-yellow-300 text-xs font-mc flex items-center space-x-2 animate-bounce shadow-[3px_3px_0_rgba(0,0,0,0.8)]"
        >
          <span className="text-rose-400 font-bold">♥ +{recentGain.amount}</span>
          <span>[{CHARACTERS[recentGain.characterId].name}] 好感度上升!</span>
        </div>
      )}

      {/* Main Immersive HUD Box */}
      <div className="bg-black/85 p-3 sm:p-4 border-4 border-[#333333] shadow-2xl backdrop-blur-sm w-[280px] sm:w-[300px]">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-stone-700/80 pb-2 mb-2">
          <div className="text-yellow-400 font-bold font-mc text-xs uppercase tracking-wider flex items-center space-x-1.5">
            <span>⚔ 好感羁绊状态</span>
          </div>
          <div className="flex items-center space-x-1.5">
            <button
              onClick={() => onOpenDossier()}
              className="bg-[#3a3a3a] hover:bg-black text-stone-200 hover:text-white px-2 py-0.5 border border-[#111111] text-[10px] font-mc uppercase transition-colors cursor-pointer"
              title="打开全员图鉴"
            >
              图鉴
            </button>
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="bg-[#3a3a3a] hover:bg-black text-stone-200 p-0.5 border border-[#111111] text-[10px] transition-colors cursor-pointer"
              title={isExpanded ? '收起列表' : '展开全员'}
            >
              {isExpanded ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
            </button>
            <button
              onClick={() => setIsHidden(true)}
              className="bg-[#3a3a3a] hover:bg-red-950/80 text-stone-200 hover:text-red-300 px-1.5 py-0.5 border border-[#111111] text-[10px] font-mc uppercase transition-colors cursor-pointer flex items-center space-x-0.5"
              title="隐藏好感状态 (避免遮挡视野)"
            >
              <EyeOff size={11} />
              <span>隐藏</span>
            </button>
          </div>
        </div>

        {/* Current Active Character Status */}
        <div
          onClick={() => onOpenDossier(targetId)}
          className="flex items-center justify-between py-1 cursor-pointer hover:bg-white/5 px-1 rounded transition-colors"
          title="点击查看角色档案"
        >
          <div className="flex items-center space-x-2">
            <span className="text-base">{targetChar.itemIcon}</span>
            <div>
              <span className="text-xs font-bold text-stone-200 font-mc" style={{ color: targetChar.color }}>
                {targetChar.name}
              </span>
              <span className="text-[10px] text-stone-400 font-mc ml-1">
                [{targetChar.role.split(' ')[0]}]
              </span>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            {renderPixelHearts(targetScore)}
            <span className="text-xs font-pixel text-yellow-400 font-bold w-6 text-right">
              {targetScore}
            </span>
          </div>
        </div>

        {/* Expanded All 5 Characters Overview */}
        {isExpanded && (
          <div className="mt-2 pt-2 border-t border-stone-800 space-y-1.5 animate-fadeIn">
            {(Object.keys(CHARACTERS) as CharacterId[]).map((cid) => {
              const char = CHARACTERS[cid];
              const score = affection[cid] || 0;
              const isCurrent = cid === targetId;

              return (
                <div
                  key={cid}
                  onClick={() => onOpenDossier(cid)}
                  className={`flex items-center justify-between text-xs py-1 px-1 cursor-pointer transition-colors ${
                    isCurrent ? 'bg-stone-800/80 border-l-2 border-yellow-400' : 'hover:bg-white/5'
                  }`}
                >
                  <div className="flex items-center space-x-1.5">
                    <span className="text-xs">{char.itemIcon}</span>
                    <span className="font-mc text-stone-300 font-bold" style={{ color: char.color }}>
                      {char.name}
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    {renderPixelHearts(score)}
                    <span className="text-[10px] font-pixel text-stone-400 w-5 text-right">{score}</span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Minecraft EXP Level Badge */}
      <div className="bg-[#22c55e] text-black px-4 py-1 text-center font-bold font-pixel text-xs border-2 border-black shadow-[3px_3px_0_rgba(0,0,0,0.7)] flex items-center justify-between w-[280px] sm:w-[300px]">
        <span>LVL {playerLevel}</span>
        <span className="text-[10px] font-sans font-extrabold tracking-wider">EXP {totalScore} / 500</span>
      </div>
    </div>
  );
};

