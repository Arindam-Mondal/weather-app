import { Component, input } from '@angular/core';

@Component({
  selector: 'app-cloudy-animation',
  standalone: true,
  template: `
    <div class="sky-bg" [class.partly-bg]="partly()" [class.cloudy-bg]="!partly()">
      @if (partly()) {
        <div class="mini-sun"></div>
      }
      <div class="cloud cloud-1">
        <div class="cloud-body"></div>
        <div class="cloud-bump b1"></div>
        <div class="cloud-bump b2"></div>
      </div>
      <div class="cloud cloud-2">
        <div class="cloud-body"></div>
        <div class="cloud-bump b1"></div>
        <div class="cloud-bump b2"></div>
      </div>
      <div class="cloud cloud-3">
        <div class="cloud-body"></div>
        <div class="cloud-bump b1"></div>
      </div>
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
    .partly-bg { background: linear-gradient(180deg, #87ceeb 0%, #c8e8f8 100%); }
    .cloudy-bg  { background: linear-gradient(180deg, #8fa8c0 0%, #b8c8d8 100%); }

    .mini-sun {
      position: absolute;
      top: 18%;
      right: 25%;
      width: 50px;
      height: 50px;
      border-radius: 50%;
      background: radial-gradient(circle, #fff7a1 0%, #ffda00 50%, #ff8c00 100%);
      box-shadow: 0 0 20px 8px rgba(255,200,0,0.5);
      animation: sun-peek 6s ease-in-out infinite;
    }

    .cloud {
      position: absolute;
      animation: drift linear infinite;
    }
    .cloud-body {
      background: white;
      border-radius: 50px;
      position: relative;
    }
    .cloud-bump {
      position: absolute;
      background: white;
      border-radius: 50%;
    }

    .cloud-1 { top: 20%; animation-duration: 18s; animation-delay: 0s; }
    .cloud-1 .cloud-body { width: 120px; height: 40px; }
    .cloud-1 .b1 { width: 55px; height: 55px; top: -28px; left: 20px; }
    .cloud-1 .b2 { width: 40px; height: 40px; top: -20px; left: 55px; }

    .cloud-2 { top: 40%; animation-duration: 25s; animation-delay: -8s; }
    .cloud-2 .cloud-body { width: 160px; height: 50px; }
    .cloud-2 .b1 { width: 70px; height: 70px; top: -35px; left: 30px; }
    .cloud-2 .b2 { width: 50px; height: 50px; top: -25px; left: 75px; }

    .cloud-3 { top: 60%; animation-duration: 20s; animation-delay: -14s; }
    .cloud-3 .cloud-body { width: 90px; height: 30px; }
    .cloud-3 .b1 { width: 44px; height: 44px; top: -22px; left: 15px; }

    @keyframes drift {
      from { transform: translateX(-220px); }
      to   { transform: translateX(calc(100vw + 220px)); }
    }
    @keyframes sun-peek {
      0%, 100% { opacity: 0.7; transform: scale(1); }
      50%       { opacity: 1; transform: scale(1.08); }
    }
  `],
})
export class CloudyAnimationComponent {
  readonly partly = input<boolean>(false);
}
