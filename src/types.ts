export type CharacterId = 'chen' | 'yu' | 'liang' | 'fang' | 'wu';

export type ExpressionType = 'normal' | 'happy' | 'blush' | 'serious' | 'shocked' | 'thinking' | 'proud';

export type BackgroundId = 
  | 'forest_plains' 
  | 'village_dawn' 
  | 'lush_cave' 
  | 'deepslate_mine' 
  | 'nether_fortress' 
  | 'end_void' 
  | 'cozy_cabin' 
  | 'ending_genesis';

export type BgmMood = 'peaceful' | 'cave' | 'tension' | 'end' | 'warm' | 'victory';

export type SfxType = 
  | 'exp' 
  | 'pickup' 
  | 'click' 
  | 'bow' 
  | 'redstone' 
  | 'anvil' 
  | 'oof' 
  | 'chest' 
  | 'heart' 
  | 'teleport';

export interface Character {
  id: CharacterId;
  name: string;
  pinyinName: string;
  gender: '男' | '女';
  role: string;
  title: string;
  color: string;
  accentColor: string;
  signatureItem: string;
  itemIcon: string;
  personality: string;
  description: string;
  motto: string;
  favoriteBlocks: string[];
  themeMusic: BgmMood;
}

export interface ChoiceOption {
  id: string;
  text: string;
  impact: Partial<Record<CharacterId, number>>;
  reactionText?: string;
  targetCharacter?: CharacterId;
  nextLineId?: string;
  soundEffect?: SfxType;
}

export interface DialogLine {
  id: string;
  speakerId?: CharacterId | 'player' | 'narrator' | 'system';
  speakerName?: string;
  text: string;
  expression?: ExpressionType;
  background?: BackgroundId;
  bgm?: BgmMood;
  sfx?: SfxType;
  choices?: ChoiceOption[];
  affectionTarget?: CharacterId;
  affectionGain?: number;
  bannerTitle?: string;
  isActIntro?: boolean;
  isEndingLine?: boolean;
}

export interface ActInfo {
  actNumber: number;
  title: string;
  subtitle: string;
  description: string;
  location: string;
  lines: DialogLine[];
}

export interface SaveSlotData {
  slotId: number;
  timestamp: number;
  actNumber: number;
  lineIndex: number;
  currentLineId: string;
  previewText: string;
  speakerName: string;
  background: BackgroundId;
  affection: Record<CharacterId, number>;
  unlockedEndings: string[];
  dateString: string;
}

export interface EndingData {
  id: string;
  characterId?: CharacterId;
  title: string;
  subtitle: string;
  description: string;
  requirement: string;
  isSecret?: boolean;
  color: string;
  icon: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
}
