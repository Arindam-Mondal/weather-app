import { Component, input, computed } from '@angular/core';

interface Raindrop {
  left: number;
  duration: number;
  delay: number;
  opacity: number;
  height: number;
}

@Component({
  selector: 'app-rainy-animation',
  standalone: true,
  template: `
    <div class="sky-bg" [class.stormy-bg]="intense()" [class.rainy-bg]="!intense()">
      <!-- Storm clouds -->
      <div class="storm-cloud sc1">
        <div class="cloud-body"></div>
        <div class="cloud-bump b1"></div>
        <div class="cloud-bump b2"></div>
      </div>
      <div class="storm-cloud sc2">
        <div class="cloud-body"></div>
        <div class="cloud-bump b1"></div>
      </div>
      @if (intense()) {
        <div class="lightning l1"></div>
        <div class="lightning l2"></div>
      }
      <!-- Raindrops -->
      @for (drop of drops(); track $index) {
        <span
          class="drop"
          [style.left.%]="drop.left"
          [style.animation-duration.s]="drop.duration"
          [style.animation-delay.s]="drop.delay"
          [style.opacity]="drop.opacity"
          [style.height.px]="drop.height"
        ></span>
      }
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
    .rainy-bg  { background: linear-gradient(180deg, #4a6080 0%, #6a7f95 100%); }
    .stormy-bg { background: linear-gradient(180deg, #1a1a2e 0%, #2d3a4a 100%); }

    .storm-cloud {
      position: absolute;
      top: 0;
      animation: drift-cloud linear infinite;
    }
    .cloud-body {
      background: #5a6a7a;
      border-radius: 50px;
      position: relative;
    }
    .cloud-bump {
      position: absolute;
      background: #5a6a7a;
      border-radius: 50%;
    }
    .sc1 { animation-duration: 22s; animation-delay: 0s; }
    .sc1 .cloud-body { width: 150px; height: 45px; }
    .sc1 .b1 { width: 65px; height: 65px; top: -33px; left: 25px; }
    .sc1 .b2 { width: 48px; height: 48px; top: -24px; left: 72px; }

    .sc2 { animation-duration: 18s; animation-delay: -10s; top: 5%; }
    .sc2 .cloud-body { width: 110px; height: 35px; }
    .sc2 .b1 { width: 50px; height: 50px; top: -25px; left: 20px; }

    @keyframes drift-cloud {
      from { transform: translateX(-200px); }
      to   { transform: translateX(calc(100vw + 200px)); }
    }

    .drop {
      position: absolute;
      top: -20px;
      width: 2px;
      background: linear-gradient(180deg, transparent 0%, rgba(174, 214, 241, 0.9) 100%);
      border-radius: 0 0 2px 2px;
      animation: fall linear infinite;
      transform: rotate(10deg);
    }

    @keyframes fall {
      from { top: -20px; }
      to   { top: 110%; }
    }

    .lightning {
      position: absolute;
      width: 4px;
      background: #fffde7;
      transform-origin: top center;
      clip-path: polygon(40% 0%, 100% 40%, 60% 40%, 100% 100%, 0% 55%, 40% 55%);
      box-shadow: 0 0 12px 4px rgba(255,255,255,0.8);
    }
    .l1 {
      height: 80px;
      top: 40px;
      left: 30%;
      animation: flash 4s ease-in-out infinite;
      animation-delay: 0s;
    }
    .l2 {
      height: 60px;
      top: 50px;
      left: 65%;
      animation: flash 4s ease-in-out infinite;
      animation-delay: 2s;
    }
    @keyframes flash {
      0%, 88%, 100% { opacity: 0; }
      89%, 91%      { opacity: 1; }
      90%           { opacity: 0.3; }
    }
  `],
})
export class RainyAnimationComponent {
  readonly intense = input<boolean>(false);

  readonly drops = computed<Raindrop[]>(() => {
    const count = this.intense() ? 55 : 35;
    return Array.from({ length: count }, (_, i) => ({
      left:     (i * 97 + 13) % 100,
      duration: 0.5 + ((i * 37 + 7) % 10) / 10,
      delay:    -((i * 43 + 11) % 15) / 10,
      opacity:  0.5 + ((i * 17 + 3) % 5) / 10,
      height:   12 + ((i * 23 + 5) % 18),
    }));
  });
}
