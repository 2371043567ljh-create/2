import React from 'react';
import { CharacterId, ExpressionType } from '../types';

interface CharacterSpriteProps {
  characterId: CharacterId;
  expression?: ExpressionType;
  isSpeaking?: boolean;
  scale?: number;
  showParticles?: boolean;
}

export const CharacterSprite: React.FC<CharacterSpriteProps> = ({
  characterId,
  expression = 'normal',
  isSpeaking = false,
  scale = 1,
  showParticles = true,
}) => {
  // SVG Pixel Renderers for each character
  const renderPixelCharacter = () => {
    switch (characterId) {
      case 'chen':
        // 陈春池 - 森林守望者 (Forest Ranger, Blond, Green Hood, Wooden Bow)
        return (
          <svg
            viewBox="0 0 160 220"
            className="w-full h-full drop-shadow-[0_10px_20px_rgba(0,0,0,0.6)]"
            style={{ shapeRendering: 'crispEdges' }}
          >
            {/* Ambient forest sparkle */}
            {showParticles && (
              <g className="animate-pulse opacity-70">
                <rect x="20" y="40" width="4" height="4" fill="#86efac" />
                <rect x="135" y="65" width="4" height="4" fill="#4ade80" />
                <rect x="25" y="110" width="3" height="3" fill="#bbf7d0" />
              </g>
            )}

            {/* Back green cape */}
            <rect x="42" y="70" width="76" height="120" fill="#15803d" />
            <rect x="36" y="80" width="88" height="110" fill="#166534" />
            <rect x="30" y="95" width="100" height="95" fill="#14532d" />
            {/* Cape hem */}
            <rect x="30" y="185" width="100" height="8" fill="#052e16" />

            {/* Wooden Bow on back/side */}
            <g transform="translate(115, 60)">
              <rect x="4" y="0" width="6" height="110" fill="#854d0e" rx="2" />
              <rect x="2" y="15" width="10" height="80" fill="#a16207" />
              <rect x="8" y="2" width="2" height="106" fill="#fef08a" opacity="0.8" />
              {/* Bow grip & green vine wrap */}
              <rect x="2" y="50" width="10" height="12" fill="#22c55e" />
              <rect x="3" y="54" width="8" height="4" fill="#15803d" />
            </g>

            {/* Torso & Leather Tunic */}
            <rect x="52" y="85" width="56" height="75" fill="#78350f" />
            <rect x="58" y="90" width="44" height="65" fill="#92400e" />
            {/* Emerald chest brooch */}
            <rect x="74" y="95" width="12" height="12" fill="#10b981" />
            <rect x="76" y="97" width="8" height="8" fill="#34d399" />
            <rect x="78" y="99" width="4" height="4" fill="#ecfdf5" />

            {/* Quiver & Arrow Feathers on shoulder */}
            <rect x="40" y="60" width="10" height="30" fill="#713f12" />
            <rect x="38" y="50" width="4" height="12" fill="#e2e8f0" />
            <rect x="44" y="48" width="4" height="14" fill="#22c55e" />
            <rect x="41" y="52" width="2" height="8" fill="#ef4444" />

            {/* Belt */}
            <rect x="52" y="145" width="56" height="10" fill="#451a03" />
            <rect x="74" y="143" width="12" height="14" fill="#eab308" />
            <rect x="77" y="146" width="6" height="8" fill="#fef08a" />

            {/* Legs */}
            <rect x="56" y="160" width="20" height="45" fill="#3f3f46" />
            <rect x="84" y="160" width="20" height="45" fill="#3f3f46" />
            {/* Green ranger boots */}
            <rect x="54" y="190" width="24" height="25" fill="#166534" />
            <rect x="82" y="190" width="24" height="25" fill="#166534" />
            <rect x="54" y="210" width="26" height="8" fill="#14532d" />
            <rect x="82" y="210" width="26" height="8" fill="#14532d" />

            {/* Arms & Sleeves */}
            <rect x="36" y="88" width="16" height="50" fill="#15803d" />
            <rect x="108" y="88" width="16" height="50" fill="#15803d" />
            {/* Hands */}
            <rect x="38" y="138" width="12" height="12" fill="#fed7aa" />
            <rect x="110" y="138" width="12" height="12" fill="#fed7aa" />

            {/* Head (Skin base) */}
            <rect x="56" y="28" width="48" height="52" fill="#fde68a" />
            <rect x="60" y="32" width="40" height="44" fill="#fed7aa" />

            {/* Golden Blond Hair */}
            <rect x="52" y="20" width="56" height="24" fill="#eab308" />
            <rect x="50" y="26" width="10" height="34" fill="#ca8a04" />
            <rect x="100" y="26" width="10" height="34" fill="#ca8a04" />
            {/* Hair bangs */}
            <rect x="58" y="26" width="14" height="16" fill="#facc15" />
            <rect x="70" y="24" width="16" height="14" fill="#fde047" />
            <rect x="84" y="26" width="16" height="18" fill="#facc15" />
            <rect x="74" y="16" width="12" height="8" fill="#fef08a" />

            {/* Green Ranger Hood / Headband */}
            <rect x="50" y="18" width="60" height="8" fill="#16a34a" />
            <rect x="46" y="22" width="8" height="20" fill="#15803d" />
            <rect x="106" y="22" width="8" height="20" fill="#15803d" />

            {/* Eyes (Emerald Green) */}
            <g>
              {/* Left eye */}
              <rect x="66" y="44" width="8" height="10" fill="#ffffff" />
              <rect x="68" y="44" width="6" height="8" fill="#16a34a" />
              <rect x="70" y="44" width="3" height="4" fill="#4ade80" />
              <rect x="71" y="45" width="2" height="2" fill="#ffffff" />
              
              {/* Right eye */}
              <rect x="86" y="44" width="8" height="10" fill="#ffffff" />
              <rect x="86" y="44" width="6" height="8" fill="#16a34a" />
              <rect x="87" y="44" width="3" height="4" fill="#4ade80" />
              <rect x="87" y="45" width="2" height="2" fill="#ffffff" />

              {/* Eyebrows */}
              <rect x="64" y="39" width="12" height="3" fill="#a16207" />
              <rect x="84" y="39" width="12" height="3" fill="#a16207" />
            </g>

            {/* Expressions & Mouth */}
            {expression === 'blush' && (
              <g>
                <rect x="60" y="56" width="8" height="4" fill="#f87171" opacity="0.8" />
                <rect x="92" y="56" width="8" height="4" fill="#f87171" opacity="0.8" />
              </g>
            )}

            {expression === 'happy' || isSpeaking ? (
              // Open cheerful smile
              <g>
                <rect x="74" y="62" width="12" height="6" fill="#991b1b" />
                <rect x="76" y="62" width="8" height="2" fill="#ffffff" />
                <rect x="76" y="65" width="8" height="3" fill="#f87171" />
              </g>
            ) : expression === 'serious' ? (
              // Straight determined line
              <rect x="74" y="64" width="12" height="2" fill="#78350f" />
            ) : expression === 'shocked' ? (
              // 'O' mouth
              <rect x="76" y="60" width="8" height="8" fill="#78350f" />
            ) : (
              // Gentle warm smile
              <g>
                <rect x="74" y="62" width="12" height="3" fill="#92400e" />
                <rect x="84" y="60" width="3" height="3" fill="#92400e" />
              </g>
            )}
          </svg>
        );

      case 'yu':
        // 虞亚岚 - 红石天才 (Redstone Genius, Goggles, Redstone Torch, Dark Teal Bob)
        return (
          <svg
            viewBox="0 0 160 220"
            className="w-full h-full drop-shadow-[0_10px_20px_rgba(0,0,0,0.6)]"
            style={{ shapeRendering: 'crispEdges' }}
          >
            {/* Redstone particle sparks */}
            {showParticles && (
              <g className="animate-pulse opacity-90">
                <rect x="18" y="80" width="4" height="4" fill="#ef4444" />
                <rect x="24" y="70" width="3" height="3" fill="#fca5a5" />
                <rect x="135" y="110" width="4" height="4" fill="#dc2626" />
                <rect x="140" y="125" width="3" height="3" fill="#ef4444" />
              </g>
            )}

            {/* Glowing Redstone Torch at hip / left hand */}
            <g transform="translate(18, 105)">
              <rect x="6" y="15" width="6" height="30" fill="#713f12" />
              <rect x="4" y="0" width="10" height="15" fill="#ef4444" />
              <rect x="6" y="2" width="6" height="8" fill="#fca5a5" />
              <rect x="7" y="4" width="4" height="4" fill="#ffffff" />
              {/* Red glow */}
              <circle cx="9" cy="8" r="14" fill="#ef4444" opacity="0.25" />
            </g>

            {/* Redstone Repeater / Tools on right hip */}
            <g transform="translate(122, 135)">
              <rect x="0" y="0" width="16" height="10" fill="#71717a" />
              <rect x="3" y="-6" width="3" height="6" fill="#dc2626" />
              <rect x="10" y="-6" width="3" height="6" fill="#dc2626" />
            </g>

            {/* Torso - Engineer coat / Redstone Tech vest */}
            <rect x="52" y="85" width="56" height="75" fill="#e2e8f0" />
            <rect x="58" y="90" width="44" height="70" fill="#1e293b" />
            {/* Redstone conduits / wires across vest */}
            <rect x="62" y="96" width="36" height="4" fill="#dc2626" />
            <rect x="68" y="100" width="4" height="30" fill="#ef4444" />
            <rect x="88" y="100" width="4" height="30" fill="#ef4444" />
            <rect x="72" y="115" width="16" height="4" fill="#f87171" />

            {/* Belt with brass tech buckles */}
            <rect x="52" y="150" width="56" height="10" fill="#334155" />
            <rect x="74" y="148" width="12" height="14" fill="#d97706" />
            <rect x="76" y="150" width="8" height="10" fill="#fbbf24" />

            {/* Shorts / Trousers & Boots */}
            <rect x="56" y="160" width="20" height="28" fill="#1e293b" />
            <rect x="84" y="160" width="20" height="28" fill="#1e293b" />
            {/* Engineer work boots */}
            <rect x="54" y="188" width="24" height="27" fill="#78350f" />
            <rect x="82" y="188" width="24" height="27" fill="#78350f" />
            <rect x="54" y="210" width="26" height="8" fill="#451a03" />
            <rect x="82" y="210" width="26" height="8" fill="#451a03" />

            {/* Arms & Hands */}
            <rect x="36" y="88" width="16" height="46" fill="#f1f5f9" />
            <rect x="108" y="88" width="16" height="46" fill="#f1f5f9" />
            <rect x="36" y="134" width="16" height="14" fill="#334155" />
            <rect x="108" y="134" width="16" height="14" fill="#334155" />
            <rect x="38" y="148" width="12" height="8" fill="#fed7aa" />
            <rect x="110" y="148" width="12" height="8" fill="#fed7aa" />

            {/* Head (Skin base) */}
            <rect x="56" y="28" width="48" height="52" fill="#fde68a" />
            <rect x="60" y="32" width="40" height="44" fill="#fed7aa" />

            {/* Dark Teal/Blue Sleek Short Bob Hair */}
            <rect x="52" y="18" width="56" height="30" fill="#0f172a" />
            <rect x="46" y="28" width="14" height="44" fill="#1e293b" />
            <rect x="100" y="28" width="14" height="44" fill="#1e293b" />
            {/* Hair strands */}
            <rect x="54" y="24" width="52" height="16" fill="#1e293b" />
            <rect x="56" y="30" width="14" height="18" fill="#334155" />
            <rect x="90" y="30" width="14" height="18" fill="#334155" />

            {/* Engineering Goggles on Forehead */}
            <g transform="translate(50, 16)">
              {/* Strap */}
              <rect x="0" y="12" width="60" height="6" fill="#78350f" />
              {/* Left Lens */}
              <rect x="10" y="6" width="18" height="16" fill="#b45309" />
              <rect x="12" y="8" width="14" height="12" fill="#38bdf8" />
              <rect x="14" y="10" width="4" height="4" fill="#ffffff" />
              {/* Right Lens */}
              <rect x="32" y="6" width="18" height="16" fill="#b45309" />
              <rect x="34" y="8" width="14" height="12" fill="#ef4444" />
              <rect x="36" y="10" width="4" height="4" fill="#ffffff" />
              {/* Bridge */}
              <rect x="27" y="10" width="6" height="4" fill="#78350f" />
            </g>

            {/* Redstone Dust smudge on left cheek */}
            <rect x="62" y="58" width="6" height="3" fill="#ef4444" opacity="0.6" />

            {/* Eyes (Amber / Intelligent) */}
            <g>
              {/* Left eye */}
              <rect x="66" y="46" width="8" height="9" fill="#ffffff" />
              <rect x="68" y="46" width="6" height="7" fill="#d97706" />
              <rect x="70" y="46" width="3" height="4" fill="#fbbf24" />
              <rect x="71" y="47" width="2" height="2" fill="#ffffff" />
              
              {/* Right eye */}
              <rect x="86" y="46" width="8" height="9" fill="#ffffff" />
              <rect x="86" y="46" width="6" height="7" fill="#d97706" />
              <rect x="87" y="46" width="3" height="4" fill="#fbbf24" />
              <rect x="87" y="47" width="2" height="2" fill="#ffffff" />

              {/* Eyebrows */}
              <rect x="64" y="41" width="12" height="3" fill="#0f172a" />
              <rect x="84" y="41" width="12" height="3" fill="#0f172a" />
            </g>

            {/* Expressions */}
            {expression === 'blush' && (
              <g>
                <rect x="60" y="56" width="8" height="4" fill="#f87171" opacity="0.8" />
                <rect x="92" y="56" width="8" height="4" fill="#f87171" opacity="0.8" />
              </g>
            )}

            {expression === 'thinking' || expression === 'proud' ? (
              // Smug / confident half-smirk
              <g>
                <rect x="78" y="62" width="10" height="3" fill="#991b1b" />
                <rect x="86" y="60" width="3" height="3" fill="#991b1b" />
              </g>
            ) : expression === 'happy' || isSpeaking ? (
              <g>
                <rect x="74" y="63" width="12" height="5" fill="#991b1b" />
                <rect x="76" y="63" width="8" height="2" fill="#ffffff" />
              </g>
            ) : expression === 'serious' ? (
              <rect x="74" y="64" width="12" height="2" fill="#0f172a" />
            ) : (
              <rect x="75" y="63" width="10" height="2" fill="#713f12" />
            )}
          </svg>
        );

      case 'liang':
        // 梁锦浩 - 末影使者 (Ender Envoy, Obsidian Purple Coat, Ender Eyes, Ender Particles)
        return (
          <svg
            viewBox="0 0 160 220"
            className="w-full h-full drop-shadow-[0_10px_25px_rgba(168,85,247,0.4)]"
            style={{ shapeRendering: 'crispEdges' }}
          >
            {/* Rising Purple Ender Particles */}
            {showParticles && (
              <g className="animate-pulse">
                <rect x="18" y="45" width="4" height="4" fill="#c084fc" />
                <rect x="26" y="90" width="3" height="3" fill="#a855f7" />
                <rect x="132" y="50" width="5" height="5" fill="#e879f9" />
                <rect x="138" y="95" width="3" height="3" fill="#c084fc" />
                <rect x="22" y="145" width="4" height="4" fill="#a855f7" />
                <rect x="135" y="150" width="4" height="4" fill="#d8b4fe" />
              </g>
            )}

            {/* Ender Eye Amulet around neck */}
            <g transform="translate(74, 82)">
              <rect x="0" y="0" width="12" height="12" fill="#065f46" />
              <rect x="2" y="2" width="8" height="8" fill="#10b981" />
              <rect x="4" y="4" width="4" height="4" fill="#a855f7" />
              <rect x="5" y="5" width="2" height="2" fill="#f5d0fe" />
            </g>

            {/* Obsidian & Dark Purple Trench Coat */}
            <rect x="44" y="75" width="72" height="125" fill="#1e102e" />
            <rect x="40" y="90" width="80" height="110" fill="#2e1065" />
            <rect x="36" y="110" width="88" height="90" fill="#180826" />
            {/* Coat Trim (Ender purple neon lines) */}
            <rect x="50" y="85" width="4" height="115" fill="#a855f7" />
            <rect x="106" y="85" width="4" height="115" fill="#a855f7" />

            {/* High stiff collar */}
            <rect x="48" y="70" width="14" height="22" fill="#3b0764" />
            <rect x="98" y="70" width="14" height="22" fill="#3b0764" />
            <rect x="48" y="70" width="4" height="22" fill="#c084fc" />
            <rect x="108" y="70" width="4" height="22" fill="#c084fc" />

            {/* Inner Dark Vest / Silver Chains */}
            <rect x="62" y="85" width="36" height="65" fill="#09090b" />
            <rect x="68" y="105" width="24" height="3" fill="#cbd5e1" opacity="0.6" />
            <rect x="70" y="120" width="20" height="3" fill="#cbd5e1" opacity="0.6" />

            {/* Trousers & Void boots */}
            <rect x="56" y="165" width="20" height="40" fill="#0f0717" />
            <rect x="84" y="165" width="20" height="40" fill="#0f0717" />
            <rect x="54" y="195" width="24" height="20" fill="#1e102e" />
            <rect x="82" y="195" width="24" height="20" fill="#1e102e" />
            <rect x="54" y="210" width="26" height="8" fill="#000000" />
            <rect x="82" y="210" width="26" height="8" fill="#000000" />

            {/* Arms & Long Coat Sleeves */}
            <rect x="32" y="88" width="18" height="58" fill="#2e1065" />
            <rect x="110" y="88" width="18" height="58" fill="#2e1065" />
            <rect x="34" y="146" width="14" height="12" fill="#09090b" />
            <rect x="112" y="146" width="14" height="12" fill="#09090b" />
            <rect x="36" y="158" width="10" height="8" fill="#e2e8f0" />
            <rect x="114" y="158" width="10" height="8" fill="#e2e8f0" />

            {/* Head (Pale fair skin) */}
            <rect x="56" y="28" width="48" height="52" fill="#f8fafc" />
            <rect x="60" y="32" width="40" height="44" fill="#f1f5f9" />

            {/* Jet Black & Purple-accented Hair */}
            <rect x="50" y="16" width="60" height="28" fill="#09090b" />
            <rect x="46" y="24" width="12" height="42" fill="#180826" />
            <rect x="102" y="24" width="12" height="42" fill="#180826" />
            {/* Front bangs & purple streak */}
            <rect x="56" y="24" width="16" height="22" fill="#09090b" />
            <rect x="70" y="22" width="12" height="18" fill="#581c87" />
            <rect x="80" y="24" width="20" height="24" fill="#09090b" />
            <rect x="74" y="24" width="6" height="12" fill="#a855f7" />

            {/* Glowing Purple Ender Eyes */}
            <g>
              {/* Left eye */}
              <rect x="66" y="46" width="8" height="8" fill="#3b0764" />
              <rect x="67" y="47" width="6" height="6" fill="#a855f7" />
              <rect x="68" y="48" width="4" height="4" fill="#f0abfc" />
              <rect x="69" y="49" width="2" height="2" fill="#ffffff" />
              
              {/* Right eye */}
              <rect x="86" y="46" width="8" height="8" fill="#3b0764" />
              <rect x="87" y="47" width="6" height="6" fill="#a855f7" />
              <rect x="88" y="48" width="4" height="4" fill="#f0abfc" />
              <rect x="89" y="49" width="2" height="2" fill="#ffffff" />

              {/* Eyebrows (Cool, slightly angled) */}
              <rect x="64" y="41" width="12" height="3" fill="#09090b" />
              <rect x="84" y="41" width="12" height="3" fill="#09090b" />
            </g>

            {/* Expressions */}
            {expression === 'blush' && (
              <g>
                <rect x="62" y="56" width="8" height="4" fill="#e879f9" opacity="0.8" />
                <rect x="90" y="56" width="8" height="4" fill="#e879f9" opacity="0.8" />
              </g>
            )}

            {expression === 'happy' || isSpeaking ? (
              // Rare gentle smirk
              <g>
                <rect x="76" y="63" width="8" height="3" fill="#3b0764" />
                <rect x="82" y="61" width="3" height="3" fill="#3b0764" />
              </g>
            ) : expression === 'serious' ? (
              <rect x="74" y="64" width="12" height="2" fill="#09090b" />
            ) : (
              // Calm stoic line
              <rect x="75" y="63" width="10" height="2" fill="#3b0764" />
            )}
          </svg>
        );

      case 'fang':
        // 吴露亚 - 钻石圣骑士 (Diamond Paladin, Full Diamond Armor, Brunette Hair, Broadsword)
        return (
          <svg
            viewBox="0 0 160 220"
            className="w-full h-full drop-shadow-[0_10px_25px_rgba(56,189,248,0.5)]"
            style={{ shapeRendering: 'crispEdges' }}
          >
            {/* Diamond Glint sparkle */}
            {showParticles && (
              <g className="animate-pulse">
                <rect x="22" y="70" width="4" height="4" fill="#38bdf8" />
                <rect x="26" y="66" width="2" height="2" fill="#ffffff" />
                <rect x="136" y="90" width="5" height="5" fill="#7dd3fc" />
                <rect x="140" y="86" width="2" height="2" fill="#ffffff" />
              </g>
            )}

            {/* Enchanted Diamond Sword at back */}
            <g transform="translate(118, 40)">
              {/* Blade */}
              <rect x="8" y="0" width="8" height="110" fill="#0284c7" />
              <rect x="10" y="2" width="4" height="106" fill="#38bdf8" />
              <rect x="11" y="4" width="2" height="100" fill="#e0f2fe" />
              {/* Crossguard */}
              <rect x="0" y="110" width="24" height="6" fill="#0369a1" />
              <rect x="8" y="116" width="8" height="18" fill="#713f12" />
              <rect x="6" y="134" width="12" height="8" fill="#0284c7" />
            </g>

            {/* Diamond Chestplate & Pauldrons */}
            {/* Torso Armor */}
            <rect x="50" y="82" width="60" height="75" fill="#0369a1" />
            <rect x="54" y="86" width="52" height="68" fill="#0284c7" />
            <rect x="58" y="90" width="44" height="60" fill="#38bdf8" />
            {/* Armor highlights & shading blocks */}
            <rect x="60" y="92" width="12" height="24" fill="#bae6fd" />
            <rect x="74" y="92" width="12" height="14" fill="#e0f2fe" />
            <rect x="88" y="92" width="12" height="24" fill="#0284c7" />

            {/* Left Pauldron (Heavy Diamond) */}
            <rect x="30" y="80" width="24" height="28" fill="#0284c7" />
            <rect x="32" y="82" width="20" height="24" fill="#38bdf8" />
            <rect x="34" y="84" width="8" height="10" fill="#e0f2fe" />

            {/* Right Shoulder (Partially off-duty / stylish chainmail undergarment) */}
            <rect x="106" y="82" width="22" height="24" fill="#475569" />
            <rect x="108" y="84" width="18" height="20" fill="#64748b" />
            <rect x="110" y="86" width="6" height="6" fill="#0284c7" />

            {/* Belt */}
            <rect x="50" y="148" width="60" height="12" fill="#0f172a" />
            <rect x="72" y="146" width="16" height="16" fill="#0284c7" />
            <rect x="75" y="149" width="10" height="10" fill="#38bdf8" />

            {/* Diamond Greaves & Boots */}
            <rect x="54" y="160" width="22" height="35" fill="#0284c7" />
            <rect x="84" y="160" width="22" height="35" fill="#0284c7" />
            <rect x="56" y="162" width="18" height="30" fill="#38bdf8" />
            <rect x="86" y="162" width="18" height="30" fill="#38bdf8" />
            {/* Boots */}
            <rect x="52" y="195" width="26" height="20" fill="#0369a1" />
            <rect x="82" y="195" width="26" height="20" fill="#0369a1" />
            <rect x="52" y="210" width="28" height="8" fill="#082f49" />
            <rect x="82" y="210" width="28" height="8" fill="#082f49" />

            {/* Arms & Diamond Gauntlets */}
            <rect x="34" y="108" width="18" height="32" fill="#0284c7" />
            <rect x="108" y="106" width="18" height="34" fill="#475569" />
            <rect x="32" y="140" width="20" height="18" fill="#38bdf8" />
            <rect x="108" y="140" width="20" height="18" fill="#0284c7" />

            {/* Head (Skin base) */}
            <rect x="56" y="28" width="48" height="52" fill="#fde68a" />
            <rect x="60" y="32" width="40" height="44" fill="#fed7aa" />

            {/* Layered Brunette Messy Hair & Side Ponytail */}
            <rect x="50" y="18" width="60" height="28" fill="#451a03" />
            <rect x="46" y="26" width="12" height="48" fill="#713f12" />
            <rect x="102" y="26" width="16" height="56" fill="#713f12" />
            {/* Side ponytail band & tail */}
            <rect x="114" y="38" width="18" height="30" fill="#451a03" />
            <rect x="112" y="36" width="8" height="6" fill="#38bdf8" />
            {/* Bangs */}
            <rect x="56" y="24" width="16" height="20" fill="#713f12" />
            <rect x="70" y="22" width="14" height="16" fill="#854d0e" />
            <rect x="82" y="24" width="20" height="22" fill="#713f12" />

            {/* Eyes (Sapphire Blue & Resolute) */}
            <g>
              {/* Left eye */}
              <rect x="66" y="46" width="8" height="9" fill="#ffffff" />
              <rect x="68" y="46" width="6" height="7" fill="#0284c7" />
              <rect x="70" y="46" width="3" height="4" fill="#38bdf8" />
              <rect x="71" y="47" width="2" height="2" fill="#ffffff" />
              
              {/* Right eye */}
              <rect x="86" y="46" width="8" height="9" fill="#ffffff" />
              <rect x="86" y="46" width="6" height="7" fill="#0284c7" />
              <rect x="87" y="46" width="3" height="4" fill="#38bdf8" />
              <rect x="87" y="47" width="2" height="2" fill="#ffffff" />

              {/* Eyebrows (Determined) */}
              <rect x="64" y="41" width="12" height="3" fill="#451a03" />
              <rect x="84" y="41" width="12" height="3" fill="#451a03" />
            </g>

            {/* Expressions */}
            {expression === 'blush' && (
              <g>
                <rect x="60" y="56" width="8" height="4" fill="#f87171" opacity="0.8" />
                <rect x="92" y="56" width="8" height="4" fill="#f87171" opacity="0.8" />
              </g>
            )}

            {expression === 'happy' || isSpeaking ? (
              // Heroic open smile
              <g>
                <rect x="74" y="62" width="12" height="6" fill="#991b1b" />
                <rect x="76" y="62" width="8" height="2" fill="#ffffff" />
              </g>
            ) : expression === 'serious' ? (
              <rect x="74" y="63" width="12" height="3" fill="#451a03" />
            ) : (
              // Confident grin
              <g>
                <rect x="75" y="62" width="10" height="3" fill="#713f12" />
                <rect x="83" y="61" width="3" height="2" fill="#713f12" />
              </g>
            )}
          </svg>
        );

      case 'wu':
        // 方佳璐 - 洞穴探险家 (Cave Explorer, Giant Backpack, Miner Helmet with Glow Berry Lamp, Dusty Face)
        return (
          <svg
            viewBox="0 0 160 220"
            className="w-full h-full drop-shadow-[0_10px_20px_rgba(234,179,8,0.4)]"
            style={{ shapeRendering: 'crispEdges' }}
          >
            {/* Glow Berry Golden light sparkles */}
            {showParticles && (
              <g className="animate-pulse">
                <rect x="16" y="60" width="4" height="4" fill="#fde047" />
                <rect x="20" y="56" width="2" height="2" fill="#ffffff" />
                <rect x="136" y="75" width="4" height="4" fill="#facc15" />
                <rect x="140" y="70" width="2" height="2" fill="#ffffff" />
              </g>
            )}

            {/* Giant Adventurer Backpack behind shoulders */}
            <g transform="translate(24, 70)">
              {/* Main canvas bag */}
              <rect x="10" y="10" width="92" height="95" fill="#78350f" rx="4" />
              <rect x="14" y="14" width="84" height="85" fill="#92400e" />
              {/* Side pockets & rolled bedroll on top */}
              <rect x="0" y="30" width="12" height="40" fill="#b45309" />
              <rect x="100" y="30" width="12" height="40" fill="#b45309" />
              <rect x="18" y="0" width="76" height="14" fill="#15803d" />
              {/* Torches & Pickaxe sticking out */}
              <rect x="85" y="-12" width="6" height="25" fill="#713f12" />
              <rect x="84" y="-20" width="8" height="8" fill="#ea580c" />
              <rect x="86" y="-18" width="4" height="4" fill="#fef08a" />
            </g>

            {/* Torso - Explorer Canvas Jacket */}
            <rect x="52" y="85" width="56" height="75" fill="#ca8a04" />
            <rect x="56" y="90" width="48" height="65" fill="#eab308" />
            {/* Backpack shoulder straps */}
            <rect x="58" y="85" width="8" height="70" fill="#78350f" />
            <rect x="94" y="85" width="8" height="70" fill="#78350f" />

            {/* Tool Belt & Pouch */}
            <rect x="52" y="148" width="56" height="12" fill="#451a03" />
            <rect x="60" y="152" width="14" height="14" fill="#92400e" />
            <rect x="88" y="152" width="14" height="14" fill="#92400e" />
            <rect x="74" y="146" width="12" height="14" fill="#f59e0b" />

            {/* Cargo Shorts & Knee Pads & Hiking Boots */}
            <rect x="56" y="160" width="20" height="24" fill="#713f12" />
            <rect x="84" y="160" width="20" height="24" fill="#713f12" />
            {/* Exposed knees with dust */}
            <rect x="58" y="184" width="16" height="10" fill="#fed7aa" />
            <rect x="86" y="184" width="16" height="10" fill="#fed7aa" />
            {/* Rugged Hiking boots */}
            <rect x="54" y="192" width="24" height="23" fill="#451a03" />
            <rect x="82" y="192" width="24" height="23" fill="#451a03" />
            <rect x="54" y="210" width="26" height="8" fill="#1c1917" />
            <rect x="82" y="210" width="26" height="8" fill="#1c1917" />

            {/* Arms & Hands with leather gloves */}
            <rect x="36" y="88" width="16" height="46" fill="#eab308" />
            <rect x="108" y="88" width="16" height="46" fill="#eab308" />
            <rect x="36" y="134" width="16" height="16" fill="#78350f" />
            <rect x="108" y="134" width="16" height="16" fill="#78350f" />

            {/* Head (Skin base) */}
            <rect x="56" y="28" width="48" height="52" fill="#fde68a" />
            <rect x="60" y="32" width="40" height="44" fill="#fed7aa" />

            {/* Warm Chestnut Bouncy Hair */}
            <rect x="50" y="20" width="60" height="28" fill="#7c2d12" />
            <rect x="46" y="26" width="12" height="46" fill="#9a3412" />
            <rect x="102" y="26" width="12" height="46" fill="#9a3412" />
            {/* Side hair buns */}
            <rect x="38" y="36" width="12" height="16" fill="#7c2d12" rx="2" />
            <rect x="110" y="36" width="12" height="16" fill="#7c2d12" rx="2" />

            {/* Yellow Miner Hardhat with Glowing Lamp */}
            <g transform="translate(48, 8)">
              {/* Helmet Dome */}
              <rect x="6" y="4" width="52" height="20" fill="#eab308" />
              <rect x="2" y="20" width="60" height="6" fill="#ca8a04" />
              {/* Helmet Ridge */}
              <rect x="28" y="0" width="8" height="16" fill="#fef08a" />

              {/* Miner Headlamp (Glow Berry style lantern) */}
              <rect x="24" y="12" width="16" height="14" fill="#713f12" />
              <rect x="26" y="14" width="12" height="10" fill="#fef08a" />
              <rect x="28" y="16" width="8" height="6" fill="#ffffff" />
              {/* Light beam circle */}
              <circle cx="32" cy="19" r="16" fill="#fef08a" opacity="0.3" />
            </g>

            {/* Cute dirt smudges on cheeks */}
            <rect x="62" y="56" width="6" height="4" fill="#78350f" opacity="0.45" />
            <rect x="92" y="58" width="6" height="4" fill="#78350f" opacity="0.45" />

            {/* Eyes (Golden Brown & Sparkling) */}
            <g>
              {/* Left eye */}
              <rect x="66" y="44" width="8" height="10" fill="#ffffff" />
              <rect x="68" y="44" width="6" height="8" fill="#a16207" />
              <rect x="70" y="44" width="3" height="4" fill="#facc15" />
              <rect x="71" y="45" width="2" height="2" fill="#ffffff" />
              
              {/* Right eye */}
              <rect x="86" y="44" width="8" height="10" fill="#ffffff" />
              <rect x="86" y="44" width="6" height="8" fill="#a16207" />
              <rect x="87" y="44" width="3" height="4" fill="#facc15" />
              <rect x="87" y="45" width="2" height="2" fill="#ffffff" />

              {/* Eyebrows (Curved, energetic) */}
              <rect x="64" y="39" width="12" height="3" fill="#7c2d12" />
              <rect x="84" y="39" width="12" height="3" fill="#7c2d12" />
            </g>

            {/* Expressions */}
            {expression === 'blush' && (
              <g>
                <rect x="60" y="54" width="8" height="4" fill="#f87171" opacity="0.85" />
                <rect x="92" y="54" width="8" height="4" fill="#f87171" opacity="0.85" />
              </g>
            )}

            {expression === 'happy' || isSpeaking ? (
              // Radiant wide open smile
              <g>
                <rect x="72" y="60" width="16" height="8" fill="#991b1b" />
                <rect x="74" y="60" width="12" height="3" fill="#ffffff" />
                <rect x="76" y="64" width="8" height="3" fill="#f87171" />
              </g>
            ) : expression === 'shocked' ? (
              <rect x="75" y="60" width="10" height="9" fill="#991b1b" />
            ) : (
              // Cheerful perky grin
              <g>
                <rect x="74" y="61" width="12" height="4" fill="#92400e" />
                <rect x="75" y="62" width="10" height="2" fill="#ffffff" />
              </g>
            )}
          </svg>
        );

      default:
        return null;
    }
  };

  return (
    <div
      className={`relative transition-all duration-300 flex items-center justify-center select-none ${
        isSpeaking ? 'scale-105 filter drop-shadow-[0_0_15px_rgba(255,255,255,0.4)]' : 'scale-100 opacity-95'
      }`}
      style={{
        transform: `scale(${scale})`,
      }}
    >
      <div className="w-64 h-84 md:w-80 md:h-100 max-h-[68vh]">
        {renderPixelCharacter()}
      </div>
    </div>
  );
};
