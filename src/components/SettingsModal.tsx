import React from 'react';
import { X, Volume2, VolumeX, Sliders, RotateCcw } from 'lucide-react';
import { soundEngine } from '../utils/audio';

interface SettingsModalProps {
  isOpen: boolean;
  bgmVolume: number;
  sfxVolume: number;
  isMuted: boolean;
  textSpeed: number;
  autoDelay: number;
  onClose: () => void;
  onSetBgmVolume: (val: number) => void;
  onSetSfxVolume: (val: number) => void;
  onToggleMute: () => void;
  onSetTextSpeed: (val: number) => void;
  onSetAutoDelay: (val: number) => void;
  onResetProgress: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  bgmVolume,
  sfxVolume,
  isMuted,
  textSpeed,
  autoDelay,
  onClose,
  onSetBgmVolume,
  onSetSfxVolume,
  onToggleMute,
  onSetTextSpeed,
  onSetAutoDelay,
  onResetProgress,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-md select-none animate-fadeIn">
      <div className="mc-box w-full max-w-lg rounded-2xl overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-stone-700 bg-stone-900/90">
          <div className="flex items-center space-x-2 font-mc text-amber-300">
            <Sliders size={18} />
            <span className="text-base sm:text-lg mc-glow-gold">系统设定 (Game Settings)</span>
          </div>
          <button
            onClick={() => { soundEngine.playSfx('click'); onClose(); }}
            className="p-1 rounded text-stone-400 hover:text-stone-100 hover:bg-stone-800 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Form Body */}
        <div className="p-5 sm:p-6 space-y-5 bg-stone-950/70 font-mc">
          {/* Mute toggle */}
          <div className="flex items-center justify-between p-3 rounded-xl bg-stone-900 border border-stone-800">
            <div className="flex items-center space-x-2 text-stone-200 text-xs sm:text-sm">
              {isMuted ? <VolumeX className="text-red-400" size={18} /> : <Volume2 className="text-emerald-400" size={18} />}
              <span>全局静音开关</span>
            </div>
            <button
              onClick={onToggleMute}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                isMuted ? 'bg-red-900/80 text-red-200 border border-red-700' : 'bg-emerald-900/80 text-emerald-200 border border-emerald-700'
              }`}
            >
              {isMuted ? '已静音' : '声音开启'}
            </button>
          </div>

          {/* BGM Volume */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs text-stone-300">
              <span>背景音乐音量 (BGM):</span>
              <span className="text-amber-400 font-pixel">{Math.round(bgmVolume * 100)}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={bgmVolume}
              onChange={(e) => onSetBgmVolume(parseFloat(e.target.value))}
              className="w-full h-2 bg-stone-800 rounded-lg appearance-none cursor-pointer accent-amber-400"
            />
          </div>

          {/* SFX Volume */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs text-stone-300">
              <span>交互音效音量 (SFX):</span>
              <span className="text-amber-400 font-pixel">{Math.round(sfxVolume * 100)}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={sfxVolume}
              onChange={(e) => onSetSfxVolume(parseFloat(e.target.value))}
              className="w-full h-2 bg-stone-800 rounded-lg appearance-none cursor-pointer accent-amber-400"
            />
          </div>

          {/* Text Speed */}
          <div className="space-y-2">
            <span className="text-xs text-stone-300 block">文本播放速度:</span>
            <div className="grid grid-cols-3 gap-2">
              {[
                { label: '慢速', val: 45 },
                { label: '标准', val: 25 },
                { label: '极速', val: 0 },
              ].map((item) => (
                <button
                  key={item.label}
                  onClick={() => { soundEngine.playSfx('click'); onSetTextSpeed(item.val); }}
                  className={`py-1.5 rounded-lg text-xs border ${
                    textSpeed === item.val
                      ? 'bg-amber-950/80 border-amber-500 text-amber-300'
                      : 'bg-stone-900 border-stone-800 text-stone-400 hover:text-stone-200'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Auto Advance Delay */}
          <div className="space-y-2">
            <span className="text-xs text-stone-300 block">自动播放停留时长:</span>
            <div className="grid grid-cols-3 gap-2">
              {[
                { label: '2.0秒', val: 2000 },
                { label: '3.5秒', val: 3500 },
                { label: '5.0秒', val: 5000 },
              ].map((item) => (
                <button
                  key={item.label}
                  onClick={() => { soundEngine.playSfx('click'); onSetAutoDelay(item.val); }}
                  className={`py-1.5 rounded-lg text-xs border ${
                    autoDelay === item.val
                      ? 'bg-amber-950/80 border-amber-500 text-amber-300'
                      : 'bg-stone-900 border-stone-800 text-stone-400 hover:text-stone-200'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Reset progress */}
          <div className="pt-2 border-t border-stone-800 flex justify-between items-center">
            <span className="text-[11px] text-stone-500 font-sans">重置所有好感与历史存档</span>
            <button
              onClick={() => {
                if (window.confirm('确定要重置所有游戏数据和存档吗？')) {
                  soundEngine.playSfx('oof');
                  onResetProgress();
                }
              }}
              className="px-3 py-1.5 rounded bg-red-950/40 hover:bg-red-900 text-red-400 hover:text-red-200 text-xs border border-red-800/80 flex items-center space-x-1"
            >
              <RotateCcw size={12} />
              <span>重置数据</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
