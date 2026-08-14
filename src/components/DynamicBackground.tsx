import React, { useEffect, useRef } from 'react';
import { BackgroundId } from '../types';

interface DynamicBackgroundProps {
  backgroundId: BackgroundId;
  enableWeather?: boolean;
}

export const DynamicBackground: React.FC<DynamicBackgroundProps> = ({
  backgroundId,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || window.innerWidth);
    let height = (canvas.height = canvas.parentElement?.clientHeight || window.innerHeight);

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
    };

    window.addEventListener('resize', handleResize);

    // Particle state
    interface Particle {
      x: number;
      y: number;
      size: number;
      vx: number;
      vy: number;
      color: string;
      alpha: number;
      type: 'spark' | 'ender' | 'leaf' | 'glow' | 'cloud';
    }

    const particles: Particle[] = [];
    const count = backgroundId === 'end_void' ? 60 : backgroundId === 'nether_fortress' ? 50 : 35;

    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.floor(Math.random() * 4) + 2,
        vx: (Math.random() - 0.5) * 0.8,
        vy: backgroundId === 'end_void' ? -Math.random() * 1.2 - 0.3 : (Math.random() - 0.5) * 0.6,
        color:
          backgroundId === 'end_void'
            ? ['#c084fc', '#d8b4fe', '#a855f7', '#f5d0fe'][Math.floor(Math.random() * 4)]
            : backgroundId === 'nether_fortress'
            ? ['#f97316', '#ef4444', '#facc15', '#ea580c'][Math.floor(Math.random() * 4)]
            : backgroundId === 'lush_cave'
            ? ['#fef08a', '#86efac', '#4ade80', '#e0e7ff'][Math.floor(Math.random() * 4)]
            : ['#bbf7d0', '#86efac', '#fef08a'][Math.floor(Math.random() * 3)],
        alpha: Math.random() * 0.7 + 0.3,
        type: backgroundId === 'end_void' ? 'ender' : 'spark',
      });
    }

    let time = 0;

    const render = () => {
      time += 0.02;
      ctx.clearRect(0, 0, width, height);

      // Render custom atmospheric background layers
      switch (backgroundId) {
        case 'forest_plains':
        case 'village_dawn': {
          // Sunny Voxel Village & Plains
          const skyGrad = ctx.createLinearGradient(0, 0, 0, height);
          skyGrad.addColorStop(0, '#38bdf8');
          skyGrad.addColorStop(0.65, '#7dd3fc');
          skyGrad.addColorStop(1, '#bae6fd');
          ctx.fillStyle = skyGrad;
          ctx.fillRect(0, 0, width, height);

          // Minecraft Pixel Sun
          const sunX = width * 0.78;
          const sunY = height * 0.18;
          ctx.fillStyle = '#fef08a';
          ctx.fillRect(sunX - 28, sunY - 28, 56, 56);
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(sunX - 20, sunY - 20, 40, 40);

          // Pixel Clouds
          ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
          const cloudOffset1 = (time * 15) % (width + 300) - 150;
          ctx.fillRect(cloudOffset1, height * 0.12, 160, 36);
          ctx.fillRect(cloudOffset1 + 30, height * 0.08, 100, 40);

          const cloudOffset2 = ((time * 8) + width * 0.5) % (width + 300) - 150;
          ctx.fillRect(cloudOffset2, height * 0.22, 210, 42);

          // Distant mountains (Green & Stone voxel blocks)
          ctx.fillStyle = '#4ade80';
          ctx.beginPath();
          ctx.moveTo(0, height * 0.65);
          ctx.lineTo(width * 0.25, height * 0.48);
          ctx.lineTo(width * 0.5, height * 0.62);
          ctx.lineTo(width * 0.85, height * 0.44);
          ctx.lineTo(width, height * 0.58);
          ctx.lineTo(width, height);
          ctx.lineTo(0, height);
          ctx.fill();

          // Fore-ground Grass & Village blocks
          ctx.fillStyle = '#22c55e';
          ctx.fillRect(0, height * 0.68, width, height * 0.32);
          ctx.fillStyle = '#16a34a';
          ctx.fillRect(0, height * 0.72, width, height * 0.28);
          ctx.fillStyle = '#78350f';
          ctx.fillRect(0, height * 0.82, width, height * 0.18);

          // Village oak house silhouettes & wheat fields
          const houseX = width * 0.15;
          const houseY = height * 0.52;
          ctx.fillStyle = '#78350f';
          ctx.fillRect(houseX, houseY, 90, 75);
          ctx.fillStyle = '#92400e';
          ctx.fillRect(houseX + 8, houseY + 12, 74, 55);
          // Cobblestone roof
          ctx.fillStyle = '#64748b';
          ctx.fillRect(houseX - 10, houseY - 18, 110, 22);
          // Window with glow
          ctx.fillStyle = '#fef08a';
          ctx.fillRect(houseX + 22, houseY + 28, 20, 20);

          // Oak Tree blocks
          const treeX = width * 0.82;
          const treeY = height * 0.42;
          ctx.fillStyle = '#713f12';
          ctx.fillRect(treeX + 24, treeY + 60, 24, 90);
          ctx.fillStyle = '#15803d';
          ctx.fillRect(treeX, treeY, 72, 70);
          ctx.fillStyle = '#16a34a';
          ctx.fillRect(treeX + 8, treeY + 8, 56, 54);
          break;
        }

        case 'lush_cave':
        case 'deepslate_mine': {
          // Lush Cave with Glow Berries & Amethyst
          const caveGrad = ctx.createLinearGradient(0, 0, 0, height);
          caveGrad.addColorStop(0, '#09090b');
          caveGrad.addColorStop(0.5, '#18181b');
          caveGrad.addColorStop(1, '#0c1a16');
          ctx.fillStyle = caveGrad;
          ctx.fillRect(0, 0, width, height);

          // Deepslate block textures on top & sides
          ctx.fillStyle = '#27272a';
          ctx.fillRect(0, 0, width, height * 0.32);
          ctx.fillStyle = '#1c1917';
          ctx.fillRect(0, height * 0.75, width, height * 0.25);

          // Mossy ceiling & hanging vines
          ctx.fillStyle = '#14532d';
          for (let x = 20; x < width; x += 60) {
            const vineLen = 60 + Math.sin(x + time) * 30;
            ctx.fillRect(x, height * 0.25, 12, vineLen);
            // Glowing Berry clusters
            ctx.fillStyle = '#facc15';
            ctx.fillRect(x - 2, height * 0.25 + vineLen - 8, 16, 16);
            ctx.fillStyle = '#fef08a';
            ctx.fillRect(x + 2, height * 0.25 + vineLen - 4, 8, 8);
            // Glow aura
            ctx.fillStyle = 'rgba(250, 204, 21, 0.15)';
            ctx.beginPath();
            ctx.arc(x + 6, height * 0.25 + vineLen, 24, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#14532d';
          }

          // Amethyst cluster in distance (Purple crystals)
          const crystalX = width * 0.75;
          const crystalY = height * 0.65;
          ctx.fillStyle = '#a855f7';
          ctx.beginPath();
          ctx.moveTo(crystalX, crystalY + 40);
          ctx.lineTo(crystalX + 15, crystalY);
          ctx.lineTo(crystalX + 30, crystalY + 40);
          ctx.fill();
          ctx.fillStyle = '#d8b4fe';
          ctx.fillRect(crystalX + 8, crystalY + 12, 14, 18);
          // Glow
          ctx.fillStyle = 'rgba(168, 85, 247, 0.2)';
          ctx.beginPath();
          ctx.arc(crystalX + 15, crystalY + 20, 35, 0, Math.PI * 2);
          ctx.fill();

          // Wooden minecart rails on ground
          ctx.fillStyle = '#713f12';
          ctx.fillRect(0, height * 0.85, width, 12);
          ctx.fillStyle = '#94a3b8';
          for (let rx = 0; rx < width; rx += 40) {
            ctx.fillRect(rx, height * 0.83, 14, 16);
          }
          break;
        }

        case 'end_void': {
          // The End floating obsidian island, purple void & stars
          const endGrad = ctx.createLinearGradient(0, 0, 0, height);
          endGrad.addColorStop(0, '#030008');
          endGrad.addColorStop(0.6, '#0f051d');
          endGrad.addColorStop(1, '#270c3e');
          ctx.fillStyle = endGrad;
          ctx.fillRect(0, 0, width, height);

          // Distant End Stars / Void noise
          ctx.fillStyle = '#e9d5ff';
          for (let s = 0; s < 40; s++) {
            const sx = (s * 97) % width;
            const sy = (s * 61) % (height * 0.6);
            ctx.fillRect(sx, sy, 2, 2);
          }

          // Floating End Island (End Stone yellow-beige)
          const islandY = height * 0.68;
          ctx.fillStyle = '#fef08a';
          ctx.fillRect(width * 0.1, islandY, width * 0.8, height * 0.32);
          ctx.fillStyle = '#fef9c3';
          ctx.fillRect(width * 0.12, islandY + 6, width * 0.76, 20);
          ctx.fillStyle = '#ca8a04';
          ctx.fillRect(width * 0.1, islandY + 30, width * 0.8, height * 0.3);

          // Obsidian Pillars with End Crystal
          const pillar1X = width * 0.22;
          ctx.fillStyle = '#09090b';
          ctx.fillRect(pillar1X, height * 0.35, 45, height * 0.35);
          ctx.fillStyle = '#18181b';
          ctx.fillRect(pillar1X + 6, height * 0.35, 33, height * 0.35);

          // End Crystal on Pillar 1
          const crystalY = height * 0.31;
          ctx.fillStyle = '#f472b6';
          ctx.fillRect(pillar1X + 12, crystalY, 20, 20);
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(pillar1X + 16, crystalY + 4, 12, 12);
          // Beam upward
          ctx.fillStyle = 'rgba(232, 121, 249, 0.25)';
          ctx.fillRect(pillar1X + 18, 0, 8, crystalY);

          // Pillar 2
          const pillar2X = width * 0.78;
          ctx.fillStyle = '#09090b';
          ctx.fillRect(pillar2X, height * 0.42, 50, height * 0.3);

          // Chorus Plant blocks
          const chorusX = width * 0.45;
          ctx.fillStyle = '#86198f';
          ctx.fillRect(chorusX, islandY - 70, 16, 70);
          ctx.fillRect(chorusX - 18, islandY - 50, 48, 16);
          ctx.fillStyle = '#f5d0fe';
          ctx.fillRect(chorusX - 18, islandY - 64, 14, 14);
          ctx.fillRect(chorusX + 18, islandY - 64, 14, 14);
          break;
        }

        case 'nether_fortress': {
          // Nether Fortress / Lava Oceans
          const netherGrad = ctx.createLinearGradient(0, 0, 0, height);
          netherGrad.addColorStop(0, '#2d0606');
          netherGrad.addColorStop(0.65, '#500707');
          netherGrad.addColorStop(1, '#7f1d1d');
          ctx.fillStyle = netherGrad;
          ctx.fillRect(0, 0, width, height);

          // Nether brick bridges & columns
          ctx.fillStyle = '#1c0a0a';
          ctx.fillRect(width * 0.1, height * 0.45, width * 0.8, 45);
          ctx.fillRect(width * 0.2, height * 0.45, 60, height * 0.55);
          ctx.fillRect(width * 0.7, height * 0.45, 60, height * 0.55);

          // Lava Sea at bottom
          ctx.fillStyle = '#ea580c';
          ctx.fillRect(0, height * 0.82, width, height * 0.18);
          ctx.fillStyle = '#facc15';
          ctx.fillRect(0, height * 0.82, width, 8);
          // Lava bubbles
          for (let bx = 30; bx < width; bx += 80) {
            const by = height * 0.84 + Math.sin(bx + time * 3) * 6;
            ctx.fillStyle = '#fef08a';
            ctx.fillRect(bx, by, 10, 8);
          }
          break;
        }

        case 'cozy_cabin': {
          // Warm Oak Cabin with Enchanting Table & Fireplace
          const cabinGrad = ctx.createLinearGradient(0, 0, 0, height);
          cabinGrad.addColorStop(0, '#261208');
          cabinGrad.addColorStop(1, '#451a03');
          ctx.fillStyle = cabinGrad;
          ctx.fillRect(0, 0, width, height);

          // Wooden planks background
          ctx.fillStyle = '#78350f';
          for (let y = 0; y < height; y += 40) {
            ctx.fillRect(0, y, width, 36);
          }

          // Bookshelves on left and right
          ctx.fillStyle = '#92400e';
          ctx.fillRect(width * 0.05, height * 0.25, 110, height * 0.6);
          ctx.fillRect(width * 0.82, height * 0.25, 110, height * 0.6);
          // Books on shelves
          const bookColors = ['#ef4444', '#3b82f6', '#10b981', '#f59e0b', '#8b5cf6'];
          for (let by = height * 0.3; by < height * 0.8; by += 45) {
            for (let bx = 0; bx < 6; bx++) {
              ctx.fillStyle = bookColors[(bx + Math.floor(by)) % bookColors.length];
              ctx.fillRect(width * 0.06 + bx * 15, by, 12, 32);
              ctx.fillRect(width * 0.83 + bx * 15, by, 12, 32);
            }
          }

          // Fireplace in center-right
          const fireX = width * 0.68;
          const fireY = height * 0.6;
          ctx.fillStyle = '#475569';
          ctx.fillRect(fireX, fireY, 90, 80);
          ctx.fillStyle = '#1e293b';
          ctx.fillRect(fireX + 15, fireY + 20, 60, 60);
          // Fire flame
          ctx.fillStyle = '#ea580c';
          ctx.fillRect(fireX + 25, fireY + 40, 40, 40);
          ctx.fillStyle = '#facc15';
          ctx.fillRect(fireX + 32, fireY + 46, 26, 30);
          ctx.fillStyle = '#fef08a';
          ctx.fillRect(fireX + 38, fireY + 54, 14, 20);

          // Warm Ambient Glow
          ctx.fillStyle = 'rgba(251, 191, 36, 0.15)';
          ctx.fillRect(0, 0, width, height);
          break;
        }

        case 'ending_genesis': {
          // Genesis Miracle - Divine Celestial Dawn with ascending blocks
          const genGrad = ctx.createLinearGradient(0, 0, 0, height);
          genGrad.addColorStop(0, '#38bdf8');
          genGrad.addColorStop(0.35, '#818cf8');
          genGrad.addColorStop(0.7, '#f472b6');
          genGrad.addColorStop(1, '#fef08a');
          ctx.fillStyle = genGrad;
          ctx.fillRect(0, 0, width, height);

          // Ascending luminous light beams
          for (let b = 0; b < 6; b++) {
            const bx = width * (0.15 + b * 0.14);
            ctx.fillStyle = 'rgba(255, 255, 255, 0.22)';
            ctx.fillRect(bx, 0, 24, height);
          }
          break;
        }
      }

      // Draw and update active floating particles
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.fillRect(p.x, p.y, p.size, p.size);
      });
      ctx.globalAlpha = 1.0;

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [backgroundId]);

  return (
    <div className="absolute inset-0 overflow-hidden select-none pointer-events-none">
      <canvas ref={canvasRef} className="w-full h-full block" />
      {/* Subtle pixel grid scanline overlay for true retro arcade / visual novel feel */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/60 pointer-events-none" />
    </div>
  );
};
