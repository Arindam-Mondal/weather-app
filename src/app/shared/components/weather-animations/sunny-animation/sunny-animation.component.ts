import { Component } from '@angular/core';

@Component({
  selector: 'app-sunny-animation',
  standalone: true,
  template: `
    <div class="sky-bg sunny-bg">
      <div class="sun-container">
        <div class="sun-glow"></div>
        <div class="sun">
          <div class="sun-core"></div>
          <div class="rays"></div>
        </div>
        <div class="lens-flare f1"></div>
        <div class="lens-flare f2"></div>
        <div class="lens-flare f3"></div>
      </div>
      <div class="heat-shimmer"></div>
    </div>
  `,
  styles: [`
    .sky-bg {
      width: 100%;
      height: 100%;
      position: relative;
      overflow: hidden;
      border-radius: 20px 20px 0 0;
    }
    .sunny-bg {
      background: linear-gradient(180deg, #87ceeb 0%, #fdd89e 100%);
    }
    .sun-container {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -60%);
      width: 100px;
      height: 100px;
    }
    .sun-glow {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: 160px;
      height: 160px;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(255,220,80,0.5) 0%, rgba(255,180,0,0.2) 50%, transparent 70%);
      animation: pulse-glow 3s ease-in-out infinite;
    }
    .sun {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: 70px;
      height: 70px;
      animation: rotate-sun 12s linear infinite;
    }
    .sun-core {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: 50px;
      height: 50px;
      border-radius: 50%;
      background: radial-gradient(circle, #fff7a1 0%, #ffda00 40%, #ff8c00 100%);
      box-shadow: 0 0 20px 8px rgba(255,200,0,0.6);
      z-index: 2;
    }
    .rays {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: 100px;
      height: 100px;
      border-radius: 50%;
      background: conic-gradient(
        from 0deg,
        transparent 0deg, transparent 20deg,
        rgba(255,220,0,0.7) 20deg, rgba(255,220,0,0.7) 30deg,
        transparent 30deg, transparent 50deg,
        rgba(255,220,0,0.7) 50deg, rgba(255,220,0,0.7) 60deg,
        transparent 60deg, transparent 80deg,
        rgba(255,220,0,0.7) 80deg, rgba(255,220,0,0.7) 90deg,
        transparent 90deg, transparent 110deg,
        rgba(255,220,0,0.7) 110deg, rgba(255,220,0,0.7) 120deg,
        transparent 120deg, transparent 140deg,
        rgba(255,220,0,0.7) 140deg, rgba(255,220,0,0.7) 150deg,
        transparent 150deg, transparent 170deg,
        rgba(255,220,0,0.7) 170deg, rgba(255,220,0,0.7) 180deg,
        transparent 180deg, transparent 200deg,
        rgba(255,220,0,0.7) 200deg, rgba(255,220,0,0.7) 210deg,
        transparent 210deg, transparent 230deg,
        rgba(255,220,0,0.7) 230deg, rgba(255,220,0,0.7) 240deg,
        transparent 240deg, transparent 260deg,
        rgba(255,220,0,0.7) 260deg, rgba(255,220,0,0.7) 270deg,
        transparent 270deg, transparent 290deg,
        rgba(255,220,0,0.7) 290deg, rgba(255,220,0,0.7) 300deg,
        transparent 300deg, transparent 320deg,
        rgba(255,220,0,0.7) 320deg, rgba(255,220,0,0.7) 330deg,
        transparent 330deg, transparent 350deg,
        rgba(255,220,0,0.7) 350deg, rgba(255,220,0,0.7) 360deg
      );
    }
    .lens-flare {
      position: absolute;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(255,255,255,0.9) 0%, transparent 70%);
      animation: flare-pulse 3s ease-in-out infinite;
    }
    .f1 { width: 18px; height: 18px; top: 60%; left: 60%; animation-delay: 0.5s; }
    .f2 { width: 10px; height: 10px; top: 70%; left: 72%; animation-delay: 1s; }
    .f3 { width: 14px; height: 14px; top: 62%; left: 74%; animation-delay: 1.5s; }
    .heat-shimmer {
      position: absolute;
      bottom: 0;
      left: 0;
      right: 0;
      height: 40%;
      background: linear-gradient(0deg, rgba(255,200,100,0.15) 0%, transparent 100%);
      animation: shimmer 4s ease-in-out infinite alternate;
    }
    @keyframes rotate-sun {
      from { transform: translate(-50%, -50%) rotate(0deg); }
      to   { transform: translate(-50%, -50%) rotate(360deg); }
    }
    @keyframes pulse-glow {
      0%, 100% { transform: translate(-50%, -50%) scale(1); opacity: 0.8; }
      50%       { transform: translate(-50%, -50%) scale(1.15); opacity: 1; }
    }
    @keyframes flare-pulse {
      0%, 100% { opacity: 0.4; transform: scale(1); }
      50%       { opacity: 1; transform: scale(1.3); }
    }
    @keyframes shimmer {
      from { opacity: 0.5; }
      to   { opacity: 1; }
    }
  `],
})
export class SunnyAnimationComponent {}
