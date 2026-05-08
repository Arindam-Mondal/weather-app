import { Component } from '@angular/core';
import { CitySelectorComponent } from '../city-selector/city-selector.component';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CitySelectorComponent],
  template: `
    <header class="header">
      <div class="header-content">
        <div class="brand">
          <span class="brand-icon">🌤</span>
          <div class="brand-text">
            <h1 class="title">Welcome to Weather Info</h1>
            <p class="subtitle">Real-time weather across India</p>
          </div>
        </div>
        <app-city-selector />
      </div>
    </header>
  `,
  styles: [`
    .header {
      width: 100%;
      background: linear-gradient(180deg, #1565c0 0%, #0d47a1 60%, #1a237e 100%);
      box-shadow: 0 4px 20px rgba(0,0,0,0.3);
      position: relative;
      z-index: 10;
    }
    .header::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 0;
      right: 0;
      height: 4px;
      background: linear-gradient(90deg, #42a5f5, #1e88e5, #1565c0, #1e88e5, #42a5f5);
      background-size: 200% 100%;
      animation: shimmer-line 3s linear infinite;
    }
    .header-content {
      max-width: 1200px;
      margin: 0 auto;
      padding: 24px 32px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
    }
    .brand {
      display: flex;
      align-items: center;
      gap: 14px;
    }
    .brand-icon {
      font-size: 42px;
      filter: drop-shadow(0 2px 8px rgba(0,0,0,0.3));
      animation: icon-float 4s ease-in-out infinite;
    }
    .brand-text { display: flex; flex-direction: column; gap: 2px; }
    .title {
      margin: 0;
      font-size: clamp(18px, 2.5vw, 28px);
      font-weight: 700;
      color: white;
      letter-spacing: 0.5px;
      text-shadow: 0 2px 8px rgba(0,0,0,0.3);
    }
    .subtitle {
      margin: 0;
      font-size: 13px;
      color: rgba(255,255,255,0.75);
      font-weight: 400;
      letter-spacing: 0.3px;
    }
    @keyframes shimmer-line {
      from { background-position: 0% 0%; }
      to   { background-position: 200% 0%; }
    }
    @keyframes icon-float {
      0%, 100% { transform: translateY(0); }
      50%       { transform: translateY(-4px); }
    }
  `],
})
export class HeaderComponent {}
