import React, { useState, useEffect, useCallback } from 'react';
import { 
  CharacterId, 
  DialogLine, 
  SaveSlotData, 
  ChoiceOption, 
  EndingData, 
  Achievement,
  BackgroundId,
  BgmMood
} from './types';
import { CHARACTERS } from './data/characters';
import { STORY_ACTS } from './data/storyData';
import { ENDINGS_LIST, INITIAL_ACHIEVEMENTS } from './data/endings';
import { soundEngine } from './utils/audio';

// Components
import { DynamicBackground } from './components/DynamicBackground';
import { CharacterSprite } from './components/CharacterSprite';
import { DialogueBox } from './components/DialogueBox';
import { AffectionHUD } from './components/AffectionHUD';
import { ChoiceOverlay } from './components/ChoiceOverlay';
import { AffectionModal } from './components/AffectionModal';
import { SaveLoadModal } from './components/SaveLoadModal';
import { HistoryLogModal } from './components/HistoryLogModal';
import { GalleryModal } from './components/GalleryModal';
import { SettingsModal } from './components/SettingsModal';
import { EndingScreen } from './components/EndingScreen';

import { 
  Play, 
  FolderOpen, 
  Heart, 
  Trophy, 
  Settings, 
  Sparkles, 
  Volume2, 
  VolumeX, 
  Compass, 
  HelpCircle,
  Eye,
  EyeOff
} from 'lucide-react';

const STORAGE_KEYS = {
  SLOTS: 'mc_vn_slots_v1',
  ENDINGS: 'mc_vn_endings_v1',
  ACHIEVEMENTS: 'mc_vn_achievements_v1',
  SETTINGS: 'mc_vn_settings_v1',
};

export default function App() {
  // Game Navigation State
  const [gameState, setGameState] = useState<'title' | 'playing' | 'ending'>('title');

  // Story Progress State
  const [currentActNumber, setCurrentActNumber] = useState<number>(1);
  const [currentLineIndex, setCurrentLineIndex] = useState<number>(0);
  const [history, setHistory] = useState<DialogLine[]>([]);

  // Affection State (0-100 for each of the 5 characters)
  const [affection, setAffection] = useState<Record<CharacterId, number>>({
    chen: 10,
    yu: 10,
    liang: 10,
    fang: 10,
    wu: 10,
  });

  // Recent gain alert
  const [recentGain, setRecentGain] = useState<{
    characterId: CharacterId;
    amount: number;
    text?: string;
  } | null>(null);

  // Settings & Modes
  const [isAutoPlay, setIsAutoPlay] = useState<boolean>(false);
  const [isSkipMode, setIsSkipMode] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [bgmVolume, setBgmVolume] = useState<number>(0.6);
  const [sfxVolume, setSfxVolume] = useState<number>(0.8);
  const [textSpeed, setTextSpeed] = useState<number>(25);
  const [autoDelay, setAutoDelay] = useState<number>(3000);
  const [hideUi, setHideUi] = useState<boolean>(false);

  // Modals
  const [isAffectionOpen, setIsAffectionOpen] = useState<boolean>(false);
  const [selectedDossierChar, setSelectedDossierChar] = useState<CharacterId | undefined>('chen');
  const [saveLoadMode, setSaveLoadMode] = useState<'save' | 'load' | null>(null);
  const [isHistoryOpen, setIsHistoryOpen] = useState<boolean>(false);
  const [isGalleryOpen, setIsGalleryOpen] = useState<boolean>(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState<boolean>(false);

  // Ending & Achievements
  const [currentEnding, setCurrentEnding] = useState<EndingData | null>(null);
  const [unlockedEndings, setUnlockedEndings] = useState<string[]>([]);
  const [achievements, setAchievements] = useState<Achievement[]>(INITIAL_ACHIEVEMENTS);

  // Save Slots (6 slots)
  const [saveSlots, setSaveSlots] = useState<(SaveSlotData | null)[]>(Array(6).fill(null));

  // Load persistent user data from localStorage
  useEffect(() => {
    try {
      const storedSlots = localStorage.getItem(STORAGE_KEYS.SLOTS);
      if (storedSlots) setSaveSlots(JSON.parse(storedSlots));

      const storedEndings = localStorage.getItem(STORAGE_KEYS.ENDINGS);
      if (storedEndings) setUnlockedEndings(JSON.parse(storedEndings));

      const storedAchievements = localStorage.getItem(STORAGE_KEYS.ACHIEVEMENTS);
      if (storedAchievements) setAchievements(JSON.parse(storedAchievements));

      const storedSettings = localStorage.getItem(STORAGE_KEYS.SETTINGS);
      if (storedSettings) {
        const s = JSON.parse(storedSettings);
        if (s.bgmVolume !== undefined) setBgmVolume(s.bgmVolume);
        if (s.sfxVolume !== undefined) setSfxVolume(s.sfxVolume);
        if (s.isMuted !== undefined) setIsMuted(s.isMuted);
        if (s.textSpeed !== undefined) setTextSpeed(s.textSpeed);
        if (s.autoDelay !== undefined) setAutoDelay(s.autoDelay);
      }
    } catch {
      // Ignore localStorage parse error
    }
  }, []);

  // Sync settings to soundEngine
  useEffect(() => {
    soundEngine.setBgmVolume(bgmVolume);
    soundEngine.setSfxVolume(sfxVolume);
    soundEngine.setMuted(isMuted);

    try {
      localStorage.setItem(
        STORAGE_KEYS.SETTINGS,
        JSON.stringify({ bgmVolume, sfxVolume, isMuted, textSpeed, autoDelay })
      );
    } catch {
      // Ignore
    }
  }, [bgmVolume, sfxVolume, isMuted, textSpeed, autoDelay]);

  // Current Act & Line retrieval
  const currentAct = STORY_ACTS.find((a) => a.actNumber === currentActNumber) || STORY_ACTS[0];
  const currentLine: DialogLine = currentAct.lines[currentLineIndex] || currentAct.lines[0];

  // Play audio triggers on line change
  useEffect(() => {
    if (gameState !== 'playing') return;

    if (currentLine.bgm) {
      soundEngine.playBgm(currentLine.bgm);
    }

    if (currentLine.sfx) {
      soundEngine.playSfx(currentLine.sfx);
    }

    // Add to history if not already top
    setHistory((prev) => {
      if (prev.length > 0 && prev[prev.length - 1].id === currentLine.id) {
        return prev;
      }
      return [...prev, currentLine];
    });

    // Check line-based achievements
    if (currentActNumber === 1 && currentLineIndex === 22) {
      unlockAchievement('meet_all');
    } else if (currentActNumber === 2 && currentLineIndex >= 7) {
      unlockAchievement('diamond_age');
    } else if (currentActNumber === 3) {
      unlockAchievement('nether_portal');
    } else if (currentActNumber === 4) {
      unlockAchievement('the_end');
    }
  }, [gameState, currentActNumber, currentLineIndex, currentLine]);

  // Unlock an achievement helper
  const unlockAchievement = useCallback((id: string) => {
    setAchievements((prev) => {
      const updated = prev.map((a) => (a.id === id ? { ...a, unlocked: true } : a));
      try {
        localStorage.setItem(STORAGE_KEYS.ACHIEVEMENTS, JSON.stringify(updated));
      } catch {
        // Ignore
      }
      return updated;
    });
  }, []);

  // Unlock an ending helper
  const unlockEnding = useCallback((endingId: string) => {
    setUnlockedEndings((prev) => {
      if (prev.includes(endingId)) return prev;
      const updated = [...prev, endingId];
      try {
        localStorage.setItem(STORAGE_KEYS.ENDINGS, JSON.stringify(updated));
      } catch {
        // Ignore
      }
      return updated;
    });
    unlockAchievement('free_the_end');
    if (endingId === 'genesis_miracle') {
      unlockAchievement('genesis_secret');
    }
  }, [unlockAchievement]);

  // Check if any character reaches 80 affection
  useEffect(() => {
    const hasHighBond = (Object.values(affection) as number[]).some((v) => v >= 80);
    if (hasHighBond) {
      unlockAchievement('heart_master');
    }
  }, [affection, unlockAchievement]);

  // Advance to next dialogue line
  const handleAdvance = useCallback(() => {
    if (currentLine.choices && currentLine.choices.length > 0) {
      // Waiting for player choice
      return;
    }

    if (currentLine.isEndingLine) {
      // Trigger Ending Screen
      resolveEnding();
      return;
    }

    if (currentLineIndex < currentAct.lines.length - 1) {
      setCurrentLineIndex((prev) => prev + 1);
    } else {
      // Advance to next Act
      if (currentActNumber < 5) {
        soundEngine.playSfx('exp');
        setCurrentActNumber((prev) => prev + 1);
        setCurrentLineIndex(0);
      } else {
        // End of story
        resolveEnding();
      }
    }
  }, [currentLine, currentLineIndex, currentAct, currentActNumber]);

  // Ending Resolver logic
  const resolveEnding = () => {
    // Check if secret Genesis ending is met (all scores >= 50 or average high)
    const allHigh = (Object.values(affection) as number[]).every((val) => val >= 45);

    // Find character with highest score
    const entries = Object.entries(affection) as [CharacterId, number][];
    entries.sort((a, b) => b[1] - a[1]);
    const topChar = entries[0][0];

    let chosenEnding: EndingData;
    if (allHigh && currentLine.id?.includes('all')) {
      chosenEnding = ENDINGS_LIST.find((e) => e.id === 'genesis_miracle') || ENDINGS_LIST[0];
    } else {
      chosenEnding =
        ENDINGS_LIST.find((e) => e.characterId === topChar) ||
        ENDINGS_LIST.find((e) => e.id === `${topChar}_forest`) ||
        ENDINGS_LIST[0];
    }

    setCurrentEnding(chosenEnding);
    unlockEnding(chosenEnding.id);
    setGameState('ending');
    soundEngine.playBgm('victory');
  };

  // Handle Choice Selection
  const handleSelectChoice = (choice: ChoiceOption) => {
    // Apply affection impact
    if (choice.impact) {
      setAffection((prev) => {
        const next = { ...prev };
        Object.entries(choice.impact).forEach(([cid, gain]) => {
          const key = cid as CharacterId;
          next[key] = Math.min(100, Math.max(0, (next[key] || 0) + (gain || 0)));
        });
        return next;
      });

      // Show floating popup
      if (choice.targetCharacter && choice.impact[choice.targetCharacter]) {
        setRecentGain({
          characterId: choice.targetCharacter,
          amount: choice.impact[choice.targetCharacter]!,
          text: choice.reactionText,
        });
        setTimeout(() => setRecentGain(null), 3500);
      }
    }

    // Branch to specific target line or next
    if (choice.nextLineId) {
      const nextIdx = currentAct.lines.findIndex((l) => l.id === choice.nextLineId);
      if (nextIdx !== -1) {
        setCurrentLineIndex(nextIdx);
        return;
      }
    }

    // Default advance
    if (currentLineIndex < currentAct.lines.length - 1) {
      setCurrentLineIndex((prev) => prev + 1);
    }
  };

  // Auto Play Timer Loop
  useEffect(() => {
    if (!isAutoPlay || gameState !== 'playing' || currentLine.choices) return;

    const timer = setTimeout(() => {
      handleAdvance();
    }, autoDelay);

    return () => clearTimeout(timer);
  }, [isAutoPlay, gameState, currentLineIndex, autoDelay, currentLine, handleAdvance]);

  // Skip Mode Loop
  useEffect(() => {
    if (!isSkipMode || gameState !== 'playing' || currentLine.choices) return;

    const timer = setTimeout(() => {
      handleAdvance();
    }, 200);

    return () => clearTimeout(timer);
  }, [isSkipMode, gameState, currentLineIndex, currentLine, handleAdvance]);

  // Keyboard Shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['input', 'textarea'].includes((e.target as HTMLElement).tagName.toLowerCase())) return;

      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        if (gameState === 'playing' && !currentLine.choices) {
          handleAdvance();
        }
      } else if (e.key >= '1' && e.key <= '5' && currentLine.choices) {
        const choiceIndex = parseInt(e.key) - 1;
        if (currentLine.choices[choiceIndex]) {
          handleSelectChoice(currentLine.choices[choiceIndex]);
        }
      } else if (e.key === 'h' || e.key === 'H') {
        setHideUi((prev) => !prev);
      } else if (e.key === 'Escape') {
        setIsAffectionOpen(false);
        setSaveLoadMode(null);
        setIsHistoryOpen(false);
        setIsGalleryOpen(false);
        setIsSettingsOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameState, currentLine, handleAdvance]);

  // Start New Game
  const handleStartGame = () => {
    soundEngine.playSfx('exp');
    setGameState('playing');
    setCurrentActNumber(1);
    setCurrentLineIndex(0);
    setHistory([]);
    setAffection({
      chen: 15,
      yu: 15,
      liang: 15,
      fang: 15,
      wu: 15,
    });
    soundEngine.playBgm('peaceful');
  };

  // Save Game to Slot
  const handleSaveSlot = (slotIndex: number) => {
    const newSlot: SaveSlotData = {
      slotId: slotIndex,
      timestamp: Date.now(),
      actNumber: currentActNumber,
      lineIndex: currentLineIndex,
      currentLineId: currentLine.id,
      previewText: currentLine.text.slice(0, 50),
      speakerName: currentLine.speakerName || '冒险者',
      background: currentLine.background || 'forest_plains',
      affection: { ...affection },
      unlockedEndings: [...unlockedEndings],
      dateString: new Date().toLocaleDateString('zh-CN', {
        month: 'numeric',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
    };

    const updated = [...saveSlots];
    updated[slotIndex] = newSlot;
    setSaveSlots(updated);

    try {
      localStorage.setItem(STORAGE_KEYS.SLOTS, JSON.stringify(updated));
    } catch {
      // Ignore
    }
  };

  // Load Game from Slot
  const handleLoadSlot = (slotIndex: number) => {
    const slot = saveSlots[slotIndex];
    if (!slot) return;

    setCurrentActNumber(slot.actNumber);
    setCurrentLineIndex(slot.lineIndex);
    setAffection(slot.affection || { chen: 10, yu: 10, liang: 10, fang: 10, wu: 10 });
    setGameState('playing');
    setSaveLoadMode(null);

    const targetAct = STORY_ACTS.find((a) => a.actNumber === slot.actNumber) || STORY_ACTS[0];
    const targetLine = targetAct.lines[slot.lineIndex] || targetAct.lines[0];
    if (targetLine.bgm) {
      soundEngine.playBgm(targetLine.bgm);
    }
  };

  // Delete Slot
  const handleDeleteSlot = (slotIndex: number) => {
    const updated = [...saveSlots];
    updated[slotIndex] = null;
    setSaveSlots(updated);
    try {
      localStorage.setItem(STORAGE_KEYS.SLOTS, JSON.stringify(updated));
    } catch {
      // Ignore
    }
  };

  // Reset all progress
  const handleResetProgress = () => {
    localStorage.clear();
    setSaveSlots(Array(6).fill(null));
    setUnlockedEndings([]);
    setAchievements(INITIAL_ACHIEVEMENTS);
    setAffection({ chen: 10, yu: 10, liang: 10, fang: 10, wu: 10 });
    setGameState('title');
    setIsSettingsOpen(false);
    soundEngine.playBgm('peaceful');
  };

  // Active Background
  const currentBg: BackgroundId = currentLine?.background || (gameState === 'title' ? 'forest_plains' : 'forest_plains');

  return (
    <div className="relative w-screen h-screen overflow-hidden select-none bg-stone-950 text-stone-100 flex flex-col justify-between">
      {/* Dynamic Animated Scenic Canvas Background */}
      <DynamicBackground backgroundId={gameState === 'title' ? 'forest_plains' : currentBg} />

      {/* =========================================================================
          TITLE SCREEN
          ========================================================================= */}
      {gameState === 'title' && (
        <div className="relative z-20 w-full h-full flex flex-col justify-between items-center p-6 sm:p-10 animate-fadeIn">
          {/* Top Minecraft Branding Subtitle */}
          <div className="flex items-center space-x-2 text-xs sm:text-sm font-mc text-yellow-400 bg-black/85 px-5 py-2 border-2 border-yellow-500/60 shadow-[3px_3px_0_rgba(0,0,0,0.8)]">
            <Sparkles size={15} />
            <span>《我的世界》主题像素互动视觉小说 · 纯享版</span>
            <Sparkles size={15} />
          </div>

          {/* Main Title Banner & 5 Chibi Heroes Showcase */}
          <div className="flex flex-col items-center text-center space-y-4 my-auto">
            <div className="relative">
              <h1 className="font-mc text-3xl sm:text-5xl md:text-6xl font-extrabold text-stone-100 mc-text-shadow tracking-wider">
                MINECRAFT
              </h1>
              <h2 className="font-mc text-xl sm:text-3xl md:text-4xl font-bold text-amber-400 mc-glow-gold mt-1 tracking-widest">
                方块之恋 · 终末之诗
              </h2>
              {/* Yellow Splash Text like MC title screen */}
              <div className="absolute -right-8 -bottom-4 text-xs sm:text-sm text-yellow-300 font-pixel transform rotate-[-12deg] animate-pulse bg-black/85 px-2.5 py-1 border border-yellow-400 shadow-md">
                别忘了垂直挖矿的教训！
              </div>
            </div>

            {/* 5 Romancable Characters Preview Avatars */}
            <div className="flex items-center justify-center -space-x-4 sm:-space-x-6 py-4">
              <div className="w-24 h-32 sm:w-28 sm:h-36 transform hover:-translate-y-2 transition-transform cursor-pointer" onClick={() => { setSelectedDossierChar('chen'); setIsAffectionOpen(true); }}>
                <CharacterSprite characterId="chen" scale={0.45} showParticles={false} />
              </div>
              <div className="w-24 h-32 sm:w-28 sm:h-36 transform hover:-translate-y-2 transition-transform cursor-pointer" onClick={() => { setSelectedDossierChar('yu'); setIsAffectionOpen(true); }}>
                <CharacterSprite characterId="yu" scale={0.45} showParticles={false} />
              </div>
              <div className="w-24 h-32 sm:w-28 sm:h-36 transform hover:-translate-y-2 transition-transform cursor-pointer" onClick={() => { setSelectedDossierChar('liang'); setIsAffectionOpen(true); }}>
                <CharacterSprite characterId="liang" scale={0.45} showParticles={false} />
              </div>
              <div className="w-24 h-32 sm:w-28 sm:h-36 transform hover:-translate-y-2 transition-transform cursor-pointer" onClick={() => { setSelectedDossierChar('fang'); setIsAffectionOpen(true); }}>
                <CharacterSprite characterId="fang" scale={0.45} showParticles={false} />
              </div>
              <div className="w-24 h-32 sm:w-28 sm:h-36 transform hover:-translate-y-2 transition-transform cursor-pointer" onClick={() => { setSelectedDossierChar('wu'); setIsAffectionOpen(true); }}>
                <CharacterSprite characterId="wu" scale={0.45} showParticles={false} />
              </div>
            </div>

            <p className="text-xs sm:text-sm text-stone-200 font-mc max-w-lg bg-black/80 p-3 border-2 border-stone-700 shadow-lg">
              五位性格迥异的方块伙伴 · 五幕壮阔史诗冒险 · 实时好感度分支 · 探寻终末之诗
            </p>
          </div>

          {/* Menu Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-3 w-full max-w-xl">
            <button
              onClick={handleStartGame}
              className="bg-[#22c55e] text-black px-6 py-3.5 border-4 border-black text-sm sm:text-base font-bold font-mc uppercase shadow-[4px_4px_0_rgba(0,0,0,0.6)] hover:bg-[#16a34a] hover:text-white transition-all cursor-pointer w-full flex items-center justify-center space-x-2"
            >
              <Play size={18} />
              <span>开始新的冒险 (New Game)</span>
            </button>

            <button
              onClick={() => {
                soundEngine.playSfx('click');
                setSaveLoadMode('load');
              }}
              className="bg-[#3a3a3a] hover:bg-black text-stone-200 hover:text-white px-5 py-3 border-2 border-[#111111] text-xs sm:text-sm font-mc uppercase transition-colors shadow-[2px_2px_0_rgba(0,0,0,0.6)] cursor-pointer w-full sm:w-auto flex items-center justify-center space-x-1.5"
            >
              <FolderOpen size={16} className="text-amber-400" />
              <span>读取存档</span>
            </button>

            <button
              onClick={() => {
                soundEngine.playSfx('click');
                setIsAffectionOpen(true);
              }}
              className="bg-[#3a3a3a] hover:bg-black text-stone-200 hover:text-white px-5 py-3 border-2 border-[#111111] text-xs sm:text-sm font-mc uppercase transition-colors shadow-[2px_2px_0_rgba(0,0,0,0.6)] cursor-pointer w-full sm:w-auto flex items-center justify-center space-x-1.5"
            >
              <Heart size={16} className="text-rose-400" />
              <span>角色图鉴</span>
            </button>

            <button
              onClick={() => {
                soundEngine.playSfx('click');
                setIsGalleryOpen(true);
              }}
              className="bg-[#3a3a3a] hover:bg-black text-stone-200 hover:text-white px-5 py-3 border-2 border-[#111111] text-xs sm:text-sm font-mc uppercase transition-colors shadow-[2px_2px_0_rgba(0,0,0,0.6)] cursor-pointer w-full sm:w-auto flex items-center justify-center space-x-1.5"
            >
              <Trophy size={16} className="text-amber-400" />
              <span>画廊成就</span>
            </button>
          </div>
        </div>
      )}

      {/* =========================================================================
          IN-GAME PLAYING CANVAS
          ========================================================================= */}
      {gameState === 'playing' && (
        <div className="relative z-20 w-full h-full flex flex-col justify-between p-2 sm:p-4">
          {/* Top Bar (Act Name & Affection HUD) */}
          <div className="flex items-start justify-between w-full">
            {/* Act Badge & Quick Controls */}
            {!hideUi && (
              <div className="flex flex-col space-y-1.5 pointer-events-auto">
                <div className="bg-black/85 px-4 py-2.5 border-l-4 border-yellow-500 shadow-xl backdrop-blur-sm">
                  <div className="text-[10px] sm:text-xs text-yellow-400 font-bold uppercase tracking-wider font-mc flex items-center space-x-1.5">
                    <Compass size={12} className="text-emerald-400" />
                    <span>{currentAct.location}</span>
                  </div>
                  <h2 className="text-xs sm:text-sm md:text-base text-white font-mc font-bold tracking-tight mt-0.5">
                    {currentAct.title}
                  </h2>
                </div>

                <div className="flex items-center space-x-1 pl-0.5">
                  <button
                    onClick={() => setGameState('title')}
                    className="bg-[#3a3a3a] hover:bg-black text-stone-200 hover:text-white px-2.5 py-1 border border-[#111111] text-[10px] font-mc uppercase transition-colors shadow-[2px_2px_0_rgba(0,0,0,0.6)] cursor-pointer"
                  >
                    返回主页
                  </button>

                  <button
                    onClick={() => setHideUi(true)}
                    className="bg-[#3a3a3a] hover:bg-black text-stone-200 hover:text-white px-2 py-1 border border-[#111111] text-[10px] font-mc uppercase transition-colors shadow-[2px_2px_0_rgba(0,0,0,0.6)] flex items-center space-x-1 cursor-pointer"
                    title="隐藏界面看立绘 (按H键恢复)"
                  >
                    <EyeOff size={11} />
                    <span className="hidden sm:inline">隐藏UI</span>
                  </button>
                </div>
              </div>
            )}

            {/* Unhide UI Button if hidden */}
            {hideUi && (
              <button
                onClick={() => setHideUi(false)}
                className="bg-[#3a3a3a] hover:bg-black text-stone-100 px-4 py-2 border-2 border-stone-500 text-xs font-mc uppercase flex items-center space-x-1.5 shadow-2xl pointer-events-auto cursor-pointer"
              >
                <Eye size={14} className="text-yellow-400" />
                <span>显示UI界面 (H)</span>
              </button>
            )}

            {/* Top Right: Affection Heart Meter HUD */}
            {!hideUi && (
              <AffectionHUD
                affection={affection}
                activeSpeakerId={currentLine.speakerId}
                recentGain={recentGain}
                onOpenDossier={(cid) => {
                  if (cid) setSelectedDossierChar(cid);
                  setIsAffectionOpen(true);
                }}
              />
            )}
          </div>

          {/* Center Stage: Character Sprite & Choices */}
          <div className="flex-1 flex flex-col justify-end items-center relative min-h-0">
            {/* Act Introduction Banner if line is Act intro */}
            {currentLine.bannerTitle && (
              <div className="absolute top-8 px-6 py-2.5 rounded-xl bg-black/90 border-2 border-amber-400 text-amber-300 font-mc text-sm sm:text-base md:text-lg mc-glow-gold animate-bounce shadow-2xl z-30">
                ✦ {currentLine.bannerTitle} ✦
              </div>
            )}

            {/* Active Character Sprite */}
            {currentLine.speakerId && currentLine.speakerId in CHARACTERS && (
              <div className="mb-[-15px] sm:mb-[-20px] transition-all">
                <CharacterSprite
                  characterId={currentLine.speakerId as CharacterId}
                  expression={currentLine.expression || 'normal'}
                  isSpeaking={true}
                />
              </div>
            )}

            {/* Branching Choices Overlay */}
            {currentLine.choices && currentLine.choices.length > 0 && !hideUi && (
              <div className="w-full mb-3">
                <ChoiceOverlay
                  choices={currentLine.choices}
                  onSelectChoice={handleSelectChoice}
                />
              </div>
            )}
          </div>

          {/* Bottom Area: Minecraft Dialogue Box */}
          {!hideUi && (
            <DialogueBox
              currentLine={currentLine}
              isAutoPlay={isAutoPlay}
              isSkipMode={isSkipMode}
              isMuted={isMuted}
              textSpeed={textSpeed}
              onAdvance={handleAdvance}
              onToggleAuto={() => setIsAutoPlay(!isAutoPlay)}
              onToggleSkip={() => setIsSkipMode(!isSkipMode)}
              onToggleMute={() => setIsMuted(!isMuted)}
              onOpenSave={() => setSaveLoadMode('save')}
              onOpenLoad={() => setSaveLoadMode('load')}
              onOpenAffection={() => setIsAffectionOpen(true)}
              onOpenHistory={() => setIsHistoryOpen(true)}
              onOpenGallery={() => setIsGalleryOpen(true)}
              onOpenSettings={() => setIsSettingsOpen(true)}
            />
          )}
        </div>
      )}

      {/* =========================================================================
          ENDING SCREEN
          ========================================================================= */}
      {gameState === 'ending' && currentEnding && (
        <EndingScreen
          ending={currentEnding}
          affection={affection}
          onRestart={handleStartGame}
          onOpenGallery={() => setIsGalleryOpen(true)}
        />
      )}

      {/* =========================================================================
          MODALS & OVERLAYS
          ========================================================================= */}
      {/* Affection / Dossier Modal */}
      <AffectionModal
        isOpen={isAffectionOpen}
        initialCharacterId={selectedDossierChar}
        affection={affection}
        onClose={() => setIsAffectionOpen(false)}
      />

      {/* Save / Load Modal */}
      <SaveLoadModal
        isOpen={saveLoadMode !== null}
        mode={saveLoadMode || 'save'}
        slots={saveSlots}
        onClose={() => setSaveLoadMode(null)}
        onSaveSlot={handleSaveSlot}
        onLoadSlot={handleLoadSlot}
        onDeleteSlot={handleDeleteSlot}
      />

      {/* History Log Modal */}
      <HistoryLogModal
        isOpen={isHistoryOpen}
        history={history}
        onClose={() => setIsHistoryOpen(false)}
      />

      {/* Gallery & Achievements Modal */}
      <GalleryModal
        isOpen={isGalleryOpen}
        unlockedEndings={unlockedEndings}
        achievements={achievements}
        onClose={() => setIsGalleryOpen(false)}
      />

      {/* Settings Modal */}
      <SettingsModal
        isOpen={isSettingsOpen}
        bgmVolume={bgmVolume}
        sfxVolume={sfxVolume}
        isMuted={isMuted}
        textSpeed={textSpeed}
        autoDelay={autoDelay}
        onClose={() => setIsSettingsOpen(false)}
        onSetBgmVolume={setBgmVolume}
        onSetSfxVolume={setSfxVolume}
        onToggleMute={() => setIsMuted(!isMuted)}
        onSetTextSpeed={setTextSpeed}
        onSetAutoDelay={setAutoDelay}
        onResetProgress={handleResetProgress}
      />
    </div>
  );
}
