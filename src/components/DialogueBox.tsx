import React, { useEffect, useState } from 'react';
import { CharacterId, DialogLine } from '../types';
import { CHARACTERS } from '../data/characters';
import { 
  Save, 
  FolderOpen, 
  Heart, 
  ScrollText, 
  Play, 
  Pause, 
  FastForward, 
  Trophy, 
  Settings, 
  Volume2, 
  VolumeX,
  ChevronRight
} from 'lucide-react';
import { soundEngine } from '../utils/audio';

interface DialogueBoxProps {
  currentLine: DialogLine;
  isAutoPlay: boolean;
  isSkipMode: boolean;
  isMuted: boolean;
  textSpeed: number; // ms per char
  onAdvance: () => void;
  onToggleAuto: () => void;
  onToggleSkip: () => void;
  onToggleMute: () => void;
  onOpenSave: () => void;
  onOpenLoad: () => void;
  onOpenAffection: () => void;
  onOpenHistory: () => void;
  onOpenGallery: () => void;
  onOpenSettings: () => void;
}

export const DialogueBox: React.FC<DialogueBoxProps> = ({
  currentLine,
  isAutoPlay,
  isSkipMode,
  isMuted,
  textSpeed,
  onAdvance,
  onToggleAuto,
  onToggleSkip,
  onToggleMute,
  onOpenSave,
  onOpenLoad,
  onOpenAffection,
  onOpenHistory,
  onOpenGallery,
  onOpenSettings,
}) => {
  const [displayedText, setDisplayedText] = useState('');
  const [isTyping, setIsTyping] = useState(true);

  // Typewriter effect
  useEffect(() => {
    let index = 0;
    const fullText = currentLine.text;
    setDisplayedText('');
    setIsTyping(true);

    if (textSpeed <= 0 || isSkipMode) {
      setDisplayedText(fullText);
      setIsTyping(false);
      return;
    }

    const timer = setInterval(() => {
      index++;
      setDisplayedText(fullText.slice(0, index));
      if (index >= fullText.length) {
        setIsTyping(false);
        clearInterval(timer);
      }
    }, textSpeed);

    return () => clearInterval(timer);
  }, [currentLine.id, currentLine.text, textSpeed, isSkipMode]);

  // Handle click on dialog box
  const handleBoxClick = () => {
    if (isTyping) {
      // Instant reveal
      setDisplayedText(currentLine.text);
      setIsTyping(false);
      soundEngine.playSfx('click');
    } else {
      onAdvance();
    }
  };

  // Determine speaker information
  const speakerId = currentLine.speakerId;
  const isCharacter = speakerId && speakerId in CHARACTERS;
  const character = isCharacter ? CHARACTERS[speakerId as CharacterId] : null;

  const speakerName =
    currentLine.speakerName ||
    (character ? character.name : speakerId === 'narrator' ? '旁白' : speakerId === 'system' ? '系统提示' : '冒险者');

  const speakerColor = character ? character.color : '#ffffff';

  return (
    <div className="w-full max-w-5xl mx-auto px-2 sm:px-4 select-none pointer-events-auto flex flex-col items-center">
      {/* Main Immersive Minecraft Stone Beveled Dialog Box */}
      <div
        onClick={handleBoxClick}
        className="w-full bg-[#c6c6c6] border-[5px] sm:border-[6px] border-t-[#ffffff] border-l-[#ffffff] border-b-[#555555] border-r-[#555555] p-5 sm:p-7 shadow-2xl relative cursor-pointer min-h-[145px] sm:min-h-[165px] flex flex-col justify-between transition-all group"
      >
        {/* Nameplate - Classic Dark Raised Box */}
        {speakerName && (
          <div
            className="absolute -top-9 sm:-top-10 left-3 sm:left-6 bg-[#333333] px-4 sm:px-6 py-1.5 sm:py-2 border-[3px] sm:border-[4px] border-[#c6c6c6] text-xs sm:text-sm font-bold font-mc flex items-center space-x-2 shadow-lg"
          >
            {character && <span className="text-sm sm:text-base">{character.itemIcon}</span>}
            <span style={{ color: speakerColor }}>{speakerName}</span>
            {character && (
              <span className="text-[10px] text-stone-400 font-normal">
                [{character.title.split(' · ')[0]}]
              </span>
            )}
          </div>
        )}

        {/* Dialogue Text in Crisp High-Contrast Black */}
        <div className="text-black font-mc text-sm sm:text-base md:text-lg leading-relaxed whitespace-pre-wrap selection:bg-amber-300">
          {displayedText}
          {isTyping && <span className="inline-block w-2.5 h-4 ml-1 bg-black animate-pulse align-middle" />}
        </div>

        {/* Advance indicator */}
        {!isTyping && !currentLine.choices && (
          <div className="self-end flex items-center space-x-1 text-stone-800 hover:text-black text-xs font-mc animate-bounce mt-2 font-bold">
            <span>点击继续</span>
            <ChevronRight size={16} />
          </div>
        )}
      </div>

      {/* Bottom Minecraft Immersive Action Bar */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 w-full px-1">
        {/* Primary Action Buttons */}
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          <button
            onClick={() => { soundEngine.playSfx('click'); onOpenSave(); }}
            className="bg-[#3a3a3a] hover:bg-black text-stone-200 hover:text-white px-3 sm:px-4 py-1 sm:py-1.5 border-2 border-[#111111] text-xs font-mc uppercase transition-colors flex items-center space-x-1.5 shadow-[2px_2px_0_rgba(0,0,0,0.6)] cursor-pointer"
            title="保存游戏存档"
          >
            <Save size={13} className="text-emerald-400" />
            <span>存档</span>
          </button>

          <button
            onClick={() => { soundEngine.playSfx('click'); onOpenLoad(); }}
            className="bg-[#3a3a3a] hover:bg-black text-stone-200 hover:text-white px-3 sm:px-4 py-1 sm:py-1.5 border-2 border-[#111111] text-xs font-mc uppercase transition-colors flex items-center space-x-1.5 shadow-[2px_2px_0_rgba(0,0,0,0.6)] cursor-pointer"
            title="读取游戏存档"
          >
            <FolderOpen size={13} className="text-amber-400" />
            <span>读档</span>
          </button>

          <button
            onClick={() => { soundEngine.playSfx('click'); onOpenAffection(); }}
            className="bg-[#3a3a3a] hover:bg-black text-stone-200 hover:text-white px-3 sm:px-4 py-1 sm:py-1.5 border-2 border-[#111111] text-xs font-mc uppercase transition-colors flex items-center space-x-1.5 shadow-[2px_2px_0_rgba(0,0,0,0.6)] cursor-pointer"
            title="查看五位角色好感度与档案"
          >
            <Heart size={13} className="text-rose-400 fill-rose-500/40" />
            <span>好感面板</span>
          </button>

          <button
            onClick={() => { soundEngine.playSfx('click'); onOpenHistory(); }}
            className="bg-[#3a3a3a] hover:bg-black text-stone-200 hover:text-white px-3 sm:px-4 py-1 sm:py-1.5 border-2 border-[#111111] text-xs font-mc uppercase transition-colors flex items-center space-x-1.5 shadow-[2px_2px_0_rgba(0,0,0,0.6)] cursor-pointer"
            title="查看往期对话历史记录"
          >
            <ScrollText size={13} className="text-sky-400" />
            <span>回顾</span>
          </button>

          <button
            onClick={() => { soundEngine.playSfx('click'); onOpenGallery(); }}
            className="bg-[#3a3a3a] hover:bg-black text-stone-200 hover:text-white px-3 sm:px-4 py-1 sm:py-1.5 border-2 border-[#111111] text-xs font-mc uppercase transition-colors flex items-center space-x-1.5 shadow-[2px_2px_0_rgba(0,0,0,0.6)] cursor-pointer"
            title="查看结局画廊与成就"
          >
            <Trophy size={13} className="text-amber-400" />
            <span>画廊</span>
          </button>
        </div>

        {/* Playback & Utility Toggles */}
        <div className="flex items-center gap-1 sm:gap-1.5">
          <button
            onClick={() => { soundEngine.playSfx('click'); onToggleAuto(); }}
            className={`px-2.5 sm:px-3 py-1 sm:py-1.5 border-2 text-xs font-mc uppercase transition-colors flex items-center space-x-1 shadow-[2px_2px_0_rgba(0,0,0,0.6)] cursor-pointer ${
              isAutoPlay ? 'bg-amber-600 border-amber-300 text-white' : 'bg-[#3a3a3a] border-[#111111] text-stone-300 hover:bg-black'
            }`}
            title="自动推进剧情"
          >
            {isAutoPlay ? <Pause size={12} /> : <Play size={12} />}
            <span>自动</span>
          </button>

          <button
            onClick={() => { soundEngine.playSfx('click'); onToggleSkip(); }}
            className={`px-2.5 sm:px-3 py-1 sm:py-1.5 border-2 text-xs font-mc uppercase transition-colors flex items-center space-x-1 shadow-[2px_2px_0_rgba(0,0,0,0.6)] cursor-pointer ${
              isSkipMode ? 'bg-purple-600 border-purple-300 text-white' : 'bg-[#3a3a3a] border-[#111111] text-stone-300 hover:bg-black'
            }`}
            title="快进跳过已读对话"
          >
            <FastForward size={12} />
            <span>快进</span>
          </button>

          <button
            onClick={() => { soundEngine.playSfx('click'); onToggleMute(); }}
            className="bg-[#3a3a3a] hover:bg-black text-stone-300 p-1.5 border-2 border-[#111111] shadow-[2px_2px_0_rgba(0,0,0,0.6)] cursor-pointer"
            title={isMuted ? '取消静音' : '静音'}
          >
            {isMuted ? <VolumeX size={14} className="text-red-400" /> : <Volume2 size={14} className="text-green-400" />}
          </button>

          <button
            onClick={() => { soundEngine.playSfx('click'); onOpenSettings(); }}
            className="bg-[#3a3a3a] hover:bg-black text-stone-300 p-1.5 border-2 border-[#111111] shadow-[2px_2px_0_rgba(0,0,0,0.6)] cursor-pointer"
            title="设置与音量调节"
          >
            <Settings size={14} />
          </button>
        </div>
      </div>
    </div>
  );
};

